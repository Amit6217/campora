const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new mongoose.Schema(
  {
    // User's MNIT email (must be unique)
    email: {
      type: String,
      required: true,
      unique: true,
      // match: /^[a-zA-Z0-9._%+-]+@mnit\.ac\.in$/,
    },
    // Google OAuth ID (for users who sign in with Google)
    googleId: {
      type: String,
      default: null,
    },
    // Name (not unique, 3-60 chars)
    name: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 60,
    },
    // Department (CSE, ECE, etc.) - optional for Google OAuth users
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
    // Year of study - optional for Google OAuth users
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
      // required: true,
    },
    // User is verified after OTP verification
    isVerified: {
      type: Boolean,
      default: false,
    },
    // OTP for email verification
    otp: {
      type: String,
    },
    // OTP expiration time
    otpExpires: {
      type: Date,
    },
    role: {
      type: String,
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

// Full-text search on email and username
userSchema.index({ email: "text" });

// Add passport-local-mongoose plugin
userSchema.plugin(passportLocalMongoose, {
  usernameField: "email",
  errorMessages: {
    UserExistsError: "A user with the given email is already registered",
    MissingPasswordError: "No password was given",
    IncorrectPasswordError: "Password or email is incorrect",
    IncorrectUsernameError: "Password or email is incorrect",
    MissingUsernameError: "No email was given",
  },
});

module.exports = mongoose.model("User", userSchema);
