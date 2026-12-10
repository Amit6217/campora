const express = require("express");
const router = express.Router();
const multer = require("multer");
const Freelancer = require("../models/Freelancer");
const isAdmin = require("../middleware/isAdmin");
const {
  sendThanksEmail,
  sendNewFreelancerEmail,
  sendApprovalEmail,
  sendRejectionEmail,
} = require("../utils/freelancerMail");
const isLoggedIn = require("../middleware/isLoggedIn");

// ============ Multer Setup ============
const storage = multer.memoryStorage(); // For Cloudinary upload if needed
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (/^image\/(jpeg|jpg|png|webp)$/.test(file.mimetype)) {
      return cb(null, true);
    }
    return cb(new Error("Only JPEG, PNG, and WebP images are allowed"));
  },
});

// ============ GET: All approved freelancers ============
router.get("/approved", async (req, res) => {
  try {
    const freelancers = await Freelancer.find({ status: "approved" });
    const grouped = {};

    freelancers.forEach((freelancer) => {
      if (!grouped[freelancer.category]) grouped[freelancer.category] = [];
      grouped[freelancer.category].push(freelancer);
    });

    res.json({ success: true, freelancers: grouped });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching freelancers" });
  }
});

async function trySendEmail(fn, ...args) {
  try {
    const result = await fn(...args);
    if (result && result.success === false) {
      console.warn("⚠️ Email warning:", result.error);
    }
  } catch (mailErr) {
    console.warn("⚠️ Email error (non-fatal):", mailErr.message || mailErr);
  }
}

// ============ POST: Apply as freelancer ============
router.post("/apply", upload.single("avatar"), async (req, res) => {
  try {
    const { name, tagline, experience, phone, instagram, category, email } = req.body;
    if (!name || !phone || !instagram || !category || !email) {
      return res.status(400).json({ success: false, message: "All required fields must be filled." });
    }

    const existing = await Freelancer.findOne({ $or: [{ phone }, { email }] });
    if (existing) {
      return res.status(400).json({ success: false, message: "You have already applied." });
    }

    const newFreelancer = await Freelancer.create({
      name,
      tagline,
      experience,
      phone,
      instagram,
      category,
      email,
      avatar: req.file ? req.file.buffer.toString("base64") : undefined,
      status: "pending",
    });

    await trySendEmail(sendThanksEmail, email, name);
    await trySendEmail(sendNewFreelancerEmail, newFreelancer);

    res.status(201).json({
      success: true,
      message: "Thanks for applying! Please wait for approval.",
    });
  } catch (err) {
    console.error("💥 Error in /freelancer/apply:", err);
    res.status(500).json({ success: false, message: "Error submitting application" });
  }
});

// ============ GET: All freelancers (admin only) ============
router.get("/",isLoggedIn, isAdmin, async (req, res) => {
  try {
    const freelancers = await Freelancer.find();
    res.json({ success: true, freelancers });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching freelancers" });
  }
});

// ============ GET: Pending freelancers ============
router.get("/pending",isLoggedIn, isAdmin, async (req, res) => {
  try {
    const pending = await Freelancer.find({ status: "pending" }).sort({ createdAt: -1 });
    res.json({ success: true, freelancers: pending });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching pending freelancers" });
  }
});

// ============ PUT: Approve freelancer ============
router.put("/approve/:id",isLoggedIn, isAdmin, async (req, res) => {
  try {
    const freelancer = await Freelancer.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );

    if (!freelancer) {
      return res.status(404).json({ success: false, message: "Freelancer not found" });
    }

    await trySendEmail(sendApprovalEmail, freelancer.email, freelancer.name);
    res.json({ success: true, message: "Freelancer approved", freelancer });
  } catch (err) {
    res.status(500).json({ success: false, message: "Approval failed" });
  }
});

// ============ PUT: Reject freelancer ============
router.put("/reject/:id",isLoggedIn, isAdmin, async (req, res) => {
  try {
    const freelancer = await Freelancer.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );

    if (!freelancer) {
      return res.status(404).json({ success: false, message: "Freelancer not found" });
    }

    await trySendEmail(sendRejectionEmail, freelancer.email, freelancer.name);
    res.json({ success: true, message: "Freelancer rejected", freelancer });
  } catch (err) {
    res.status(500).json({ success: false, message: "Rejection failed" });
  }
});

// ============ PUT: Update freelancer ============
router.put("/:id",isLoggedIn, isAdmin, async (req, res) => {
  try {
    const updated = await Freelancer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: "Freelancer not found" });
    }
    res.json({ success: true, freelancer: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error updating freelancer" });
  }
});

// ============ DELETE: Remove freelancer ============
router.delete("/:id",isLoggedIn, isAdmin, async (req, res) => {
  try {
    const deleted = await Freelancer.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Freelancer not found" });
    }
    res.json({ success: true, message: "Freelancer deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error deleting freelancer" });
  }
});

module.exports = router;
