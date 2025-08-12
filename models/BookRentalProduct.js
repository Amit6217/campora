const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const BookRentalProductSchema = new Schema({
  name: { type: String, required: true },
  author: String,
  description: String,
  price: { type: Number, required: true },
  rentalPeriod: { type: String, required: true },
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
  category: { type: String, required: true },
  phone: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
});

module.exports = mongoose.model("BookRentalProduct", BookRentalProductSchema);
