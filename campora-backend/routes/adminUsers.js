const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { getAllUsers } = require("../controllers/getAllUsers");
const isAdmin = require("../middleware/isAdmin");
const isLoggedIn = require("../middleware/isLoggedIn");

// ✅ GET all users
router.get("/all-users", isLoggedIn, isAdmin, getAllUsers);

// ✅ UPDATE user
router.put("/user/:id", isLoggedIn, isAdmin, async (req, res) => {
  try {
    const { name, email, department, phone, role, isVerified } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, department, phone, role, isVerified },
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
