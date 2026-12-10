const mongoose = require("mongoose");

const freelancerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    tagline: {
      type: String,
      trim: true,
    },
    experience: {
      type: Number,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    instagram: {
      type: String,
      required: true,
      trim: true,
    },
    avatar: {
      type: String,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "tutoring",
        "development",
        "photography",
        "editor",
        "design",
        "marketing",
        "painter",
        "writing",
      ],
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Freelancer", freelancerSchema);
