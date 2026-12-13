const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // User's email (must be unique)
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    // Google OAuth ID
    googleId: {
      type: String,
      default: null,
    },
    // Display name (1-60 chars)
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 60,
    },
    // Department (CSE, ECE, etc.) - optional
    department: {
      type: String,
      enum: [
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
      ],
      required: false,
    },
    // Year of study - optional
    year: {
      type: Number,
      min: 2014,
      max: 2030,
      required: false,
    },
    // Optional phone number (10 digits)
    phone: {
      type: String,
      match: /^[0-9]{10}$/,
    },
    role: {
      type: String,
      enum: ["user", "shopowner", "admin"],
      default: "user",
      required: true,
    },
    // Account creation date
    createdAt: {
      type: Date,
      default: Date.now,
      immutable: true,
    },
  },
  {
    timestamps: true,
  }
);

// Full-text search on email
userSchema.index({ email: "text" });

module.exports = mongoose.model("User", userSchema);
