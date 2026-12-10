// models/pendingFreelancer.js
const mongoose = require("mongoose");

const pendingFreelancerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    tagline: { type: String },
    experience: { type: String },
    phone: { type: String },
    instagram: { type: String },
    avatar: { type: String }, // or use Buffer if storing directly
    category: {
      type: String,
      required: true,
      enum: ["design", "development", "writing", "tutoring", "marketing", "photography"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PendingFreelancer", pendingFreelancerSchema);
