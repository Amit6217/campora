const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  images: {
    type: [String],
    validate: {
      validator: function (val) {
        return val.length <= 4;
      },
      message: "You can upload a maximum of 4 images."
    },
    required: true
  },
  price: { type: Number, required: true },
  phone: { type: String, required: true },
  category: { type: String, required: true },
  isActive: {
    type: Boolean,
    default: true,
  },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("OurProduct", productSchema, "ourproducts");
