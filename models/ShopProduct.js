const mongoose = require("mongoose");

const shopProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        "snack item",
        "cosmetic item",
        "electric item",
        "stationery item",
        "dairy item",
        "grocery item",
        "bath room item",
        "bedding item",
        "female hygiene item",
        "household item",
      ],
      default: "stationery item",
    },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true }, // Cloudinary URL
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ShopProduct", shopProductSchema);


