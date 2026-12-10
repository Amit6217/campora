const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/User");
const { body, validationResult } = require("express-validator");
// removed nodemailer require
const crypto = require("crypto");

const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");

const isLoggedIn = require("../middleware/isLoggedIn");

// import the SendGrid mailer wrapper you created
const { sendMail } = require("../models/mailer");

// ============ Validation Middleware ============
const validateRegistration = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required"),
    // .matches(/^[a-zA-Z0-9._%+-]+@mnit\.ac\.in$/)
    // .withMessage("Must be a valid MNIT email address"),

  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 3, max: 60 })
    .withMessage("Name must be 3-60 characters"),
  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("department")
    .trim()
    .notEmpty()
    .withMessage("Department is required")
    .isIn([
      "CSE",
      "ECE",
      "ME",
      "CE",
      "EE",
      "CHEM",
      "META",
      "AIDE",
      "ARCHI",
      "Others",
    ])
    .withMessage("Invalid department"),
  body("year")
    .notEmpty()
    .withMessage("Year is required")
    .isInt({ min: 2014, max: 2025 })
    .withMessage("Year must be between 1 and 4"),

  // body("phone")
  //   .trim()
  //   .notEmpty()
  //   .withMessage("Phone number is required")
  //   .matches(/^[0-9]{10}$/)
  //   .withMessage("Phone number must be 10 digits"),
];

// ============ GET: Register ============
router.get("/register", (req, res) => {
  res
    .status(200)
    .json({ message: "Registration endpoint - use POST to register" });
});

// ============ POST: Register ============
router.post("/register", validateRegistration, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors
        .array()
        .map((err) => err.msg)
        .join(", "),
    });
  }
  const { email, name, password, department, phone } = req.body;
  const year = Number(req.body.year);
  try {
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        success: false,
        message: "Email already registered. Please log in.",
      });
    }
    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = Date.now() + 15 * 60 * 1000; // 15 minutes
    user = new User({
      email,
      name,
      department,
      year,
      phone,
      isVerified: false,
      otp,
      otpExpires,
      role: "user",
    });
    await User.register(user, password);

    // Send OTP email via SendGrid wrapper
    const subject = "Campora - Email Verification OTP";
    const htmlContent = `<p>Welcome to Campora</p>
      <p>Your OTP for Campora registration is: <strong>${otp}</strong>.</p>
      <p>It is valid for 15 minutes.</p>`;

    try {
      const sendResult = await sendMail(email, subject, htmlContent);
      if (!sendResult.success) {
        // Log and continue — user created but email failed
        console.error("Failed to send OTP email:", sendResult.error);
        return res.status(500).json({
          success: false,
          message:
            "Registration succeeded but failed to send OTP email. Please contact support.",
          error: sendResult.error,
        });
      }
    } catch (mailErr) {
      console.error("Unexpected error sending OTP email:", mailErr);
      return res.status(500).json({
        success: false,
        message:
          "Registration succeeded but failed to send OTP email. Please contact support.",
        error: mailErr.message || mailErr,
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "Registration successful! Please check your email for the OTP to verify your account.",
    });
  } catch (e) {
    console.error("Registration error:", e);
    return res.status(500).json({
      success: false,
      message: "Registration failed. Please try again.",
      error: e.message,
    });
  }
});

// ============ GET: Login ============
router.get("/login", (req, res) => {
  res.status(200).json({ message: "Login endpoint - use POST to login" });
});

// ============ POST: Login ============
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find the user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Please register first",
      });
    }

    if (!user.isVerified) {
      return res.status(400).json({
        success: false,
        message: "Account not verified. Please check your email for OTP.",
      });
    }

    const isMatch = await user.authenticate(password);
    if (!isMatch.user) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // ✅ Generate JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // ✅ Set secure cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true in prod (HTTPS only)
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax", // allow cross-origin in prod
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // ✅ Respond with user info (excluding password)
    return res.status(200).json({
      success: true,
      message: "Login successful.",
      role: user.role,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        department: user.department,
        year: user.year,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({
      success: false,
      message: "Login failed. Please try again.",
    });
  }
});

// ============ GET: Logout ============
router.get("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
  });
  res.status(200).json({ success: true, message: "Logged out successfully." });
});

// ============ POST: Logout (for frontend) ============
router.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
  });
  res.status(200).json({ success: true, message: "Logged out successfully." });
});

// ============ GET: Current User ============
router.get("/me", isLoggedIn, (req, res) => {
  if (!req.user) {
    return res
      .status(401)
      .json({ success: false, message: "Not authenticated." });
  }

  return res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      email: req.user.email,
      name: req.user.name,
      department: req.user.department,
      year: req.user.year,
      role: req.user.role,
    },
  });
});

// ============ POST: Verify OTP ============
router.post("/verify-otp", async (req, res) => {
  const { email, otp } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "User not found." });
    }
    if (user.isVerified) {
      return res
        .status(400)
        .json({ success: false, message: "User already verified." });
    }
    if (
      !user.otp ||
      !user.otpExpires ||
      user.otp !== otp ||
      user.otpExpires < Date.now()
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid or expired OTP." });
    }
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();
    return res.status(200).json({
      success: true,
      message: "Account verified successfully. You can now log in.",
    });
  } catch (e) {
    return res
      .status(500)
      .json({ success: false, message: "OTP verification failed." });
  }
});

// ============ POST: Forgot Password ============
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || !user.isVerified) {
      return res.status(400).json({
        success: false,
        message: "No verified user found with this email.",
      });
    }
    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = Date.now() + 15 * 60 * 1000; // 15 minutes
    user.otp = otp;
    user.otpExpires = otpExpires;
    await user.save();
    // Send OTP email via SendGrid wrapper
    const subject = "Campora - Password Reset OTP";
    const htmlContent = `<p>Your OTP for Campora password reset is: <strong>${otp}</strong>.</p>
      <p>It is valid for 15 minutes.</p>`;

    try {
      const sendResult = await sendMail(email, subject, htmlContent);
      if (!sendResult.success) {
        console.error("Failed to send password-reset OTP:", sendResult.error);
        return res.status(500).json({
          success: false,
          message: "Failed to send OTP for password reset.",
          error: sendResult.error,
        });
      }
    } catch (mailErr) {
      console.error("Unexpected error sending password-reset OTP:", mailErr);
      return res.status(500).json({
        success: false,
        message: "Failed to send OTP for password reset.",
        error: mailErr.message || mailErr,
      });
    }

    return res.status(200).json({
      success: true,
      message: "OTP sent to your email for password reset.",
    });
  } catch (e) {
    console.error("Forgot-password error:", e);
    return res.status(500).json({
      success: false,
      message: "Failed to send OTP for password reset.",
    });
  }
});

// ============ POST: Reset Password ============
router.post("/reset-password", async (req, res) => {
  const { email, otp, newPassword } = req.body;
  try {
    const user = await User.findOne({ email });
    if (
      !user ||
      !user.otp ||
      !user.otpExpires ||
      user.otp !== otp ||
      user.otpExpires < Date.now()
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid or expired OTP." });
    }
    await user.setPassword(newPassword);
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();
    return res.status(200).json({
      success: true,
      message: "Password reset successful. You can now log in.",
    });
  } catch (e) {
    return res
      .status(500)
      .json({ success: false, message: "Password reset failed." });
  }
});

// ============ POST: Google OAuth Login ============
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

router.post("/auth/google", async (req, res) => {
  const { credential } = req.body;

  if (!credential) {
    return res
      .status(400)
      .json({ success: false, message: "Google credential is required." });
  }

  try {
    // Verify the Google ID token
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const { sub: googleId, email, name, picture } = payload;

    // Find user by googleId OR email
    let user = await User.findOne({ $or: [{ googleId }, { email }] });

    if (user) {
      // Link Google account if user exists by email but not googleId
      if (!user.googleId) {
        user.googleId = googleId;
        await user.save();
      }
    } else {
      // Create a new user for Google sign-in (no password needed)
      user = new User({
        email,
        name: name || email.split("@")[0],
        googleId,
        isVerified: true,
        role: "user",
      });
      await user.save();
    }

    // Ensure Google users are verified
    if (!user.isVerified) {
      user.isVerified = true;
      await user.save();
    }

    // Generate JWT (same as regular login)
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Set secure cookie (same as regular login)
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(200).json({
      success: true,
      message: "Google login successful.",
      role: user.role,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        department: user.department,
        year: user.year,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Google Auth Error:", err);
    return res.status(401).json({
      success: false,
      message: "Google authentication failed. Please try again.",
    });
  }
});

module.exports = router;
