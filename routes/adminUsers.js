const express = require("express");
const router = express.Router();
const User = require("../models/User"); // ✅ FIXED: Import User model
const { getAllUsers } = require("../controllers/getAllUsers");
const isAdmin = require("../middleware/isAdmin"); // Optional middleware
const isLoggedIn = require("../middleware/isLoggedIn"); // Ensure user is logged in

// GET all users
router.get("/all-users",isLoggedIn, isAdmin, getAllUsers);

// PUT update a user
router.put("/user/:id",isLoggedIn, isAdmin, async (req, res) => {
  try {
    const { username, email, department, year, role } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { username, email, department, year, role },
      { new: true, runValidators: true }
    );

    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    res.json({ success: true, user });
  } catch (err) {
    console.error("Error updating user:", err); // For debugging
    res.status(500).json({ success: false, message: "Error updating user" });
  }
});

module.exports = router;
