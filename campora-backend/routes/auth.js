const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User");
const isLoggedIn = require("../middleware/isLoggedIn");

function getAuthCookieOptions() {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "None" : "Lax",
  };
}

function serializeUser(user) {
  return {
    id: user._id,
    email: user.email,
    name: user.name,
    department: user.department,
    year: user.year,
    role: user.role,
  };
}

// ============ POST: Google OAuth Registration & Login ============
router.post("/auth/google", async (req, res) => {
  const { credential } = req.body;

  if (!credential) {
    return res
      .status(400)
      .json({ success: false, message: "Google credential is required." });
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    return res
      .status(500)
      .json({ success: false, message: "Google OAuth is not configured on the server." });
  }

  try {
    const googleClient = new OAuth2Client(clientId);
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: clientId,
    });
    const payload = ticket.getPayload();

    if (!payload || !payload.sub || !payload.email || payload.email_verified === false) {
      return res.status(401).json({
        success: false,
        message: "Google account email is missing or unverified.",
      });
    }

    const googleId = payload.sub;
    const email = payload.email.toLowerCase().trim();
    const displayName = (payload.name || email.split("@")[0] || "User")
      .trim()
      .slice(0, 60);

    // Find user by googleId OR email
    let user = await User.findOne({ $or: [{ googleId }, { email }] });
    let isNewUser = false;

    if (user) {
      if (!user.googleId) {
        user.googleId = googleId;
        await user.save();
      }
    } else {
      isNewUser = true;
      const isConfiguredAdmin = Boolean(
        process.env.ADMIN_EMAIL &&
          email === process.env.ADMIN_EMAIL.trim().toLowerCase()
      );
      user = await User.create({
        email,
        name: displayName,
        googleId,
        role: isConfiguredAdmin ? "admin" : "user",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      ...getAuthCookieOptions(),
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(200).json({
      success: true,
      message: isNewUser
        ? "Google registration successful."
        : "Google login successful.",
      role: user.role,
      user: serializeUser(user),
    });
  } catch (err) {
    console.error("Google Auth Error:", err);
    return res.status(401).json({
      success: false,
      message: "Google authentication failed. Please try again.",
    });
  }
});

// ============ GET & POST: Logout ============
function handleLogout(req, res) {
  res.clearCookie("token", getAuthCookieOptions());
  res.status(200).json({ success: true, message: "Logged out successfully." });
}

router.get("/logout", handleLogout);
router.post("/logout", handleLogout);

// ============ GET: Current User ============
router.get("/me", isLoggedIn, (req, res) => {
  if (!req.user) {
    return res
      .status(401)
      .json({ success: false, message: "Not authenticated." });
  }

  return res.status(200).json({
    success: true,
    user: serializeUser(req.user),
  });
});

module.exports = router;
