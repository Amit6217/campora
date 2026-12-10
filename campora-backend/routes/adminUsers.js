const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { getAllUsers } = require("../controllers/adminUserController");
const isAdmin = require("../middleware/isAdmin");
const isLoggedIn = require("../middleware/isLoggedIn");

// ✅ GET all users
router.get("/all-users", isLoggedIn, isAdmin, getAllUsers);

// ✅ UPDATE user
router.put("/user/:id", isLoggedIn, isAdmin, async (req, res) => {
  try {
    const { name, email, department, phone, role, isVerified } = req.body;
    const allowedRoles = ["user", "shopowner", "admin"];
    if (role !== undefined && !allowedRoles.includes(role)) {
      return res.status(400).json({ success: false, message: "Invalid role value" });
    }

    const update = {};
    if (name !== undefined) update.name = name;
    if (email !== undefined) update.email = email;
    if (department !== undefined) update.department = department;
    if (phone !== undefined) update.phone = phone;
    if (role !== undefined) update.role = role;
    if (isVerified !== undefined) update.isVerified = isVerified;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      update,
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, user });
  } catch (err) {
    console.error("Error updating user:", err);
    res.status(500).json({ success: false, message: "Error updating user" });
  }
});

// ✅ DELETE user
router.delete("/user/:id", isLoggedIn, isAdmin, async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, message: "User deleted successfully" });
  } catch (err) {
    console.error("Error deleting user:", err);
    res.status(500).json({ success: false, message: "Error deleting user" });
  }
});

module.exports = router;
