const express = require("express");
const router = express.Router();
const multer = require("multer");
const Freelancer = require("../models/freelancer");
const isAdmin = require("../middleware/isAdmin");
const {
  sendThanksEmail,
  sendNewFreelancerEmail,
  sendApprovalEmail,
  sendRejectionEmail,
} = require("../utils/sendMail");
const isLoggedIn = require("../middleware/isLoggedIn");

// ============ Multer Setup ============
const storage = multer.memoryStorage(); // For Cloudinary upload if needed
const upload = multer({ storage });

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

// ============ POST: Apply as freelancer ============
router.post("/apply", upload.single("avatar"), async (req, res) => {
  try {
    const { name, tagline, experience, phone, instagram, category, email } = req.body;

    const existing = await Freelancer.findOne({ phone });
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

    await sendThanksEmail(email, name);
    await sendNewFreelancerEmail(newFreelancer);

    res.status(201).json({
      success: true,
      message: "Thanks for applying! Please wait for approval.",
    });
  } catch (err) {
    console.error("💥 Error in /freelancer/apply:", err);
    res.status(500).json({ success: false, message: "Error submitting application" });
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

    await sendApprovalEmail(freelancer.email, freelancer.name);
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

    await sendRejectionEmail(freelancer.email, freelancer.name);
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
    res.json({ success: true, freelancer: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error updating freelancer" });
  }
});

// ============ DELETE: Remove freelancer ============
router.delete("/:id",isLoggedIn, isAdmin, async (req, res) => {
  try {
    await Freelancer.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Freelancer deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error deleting freelancer" });
  }
});

module.exports = router;
