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
      default:0,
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
      default: "/images/default-avatar.png",
    },
    category: {
      type: String,
      required: true,
      enum: [
        "design",
        "development",
        "writing",
        "tutoring",
        "marketing",
        "photography",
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
