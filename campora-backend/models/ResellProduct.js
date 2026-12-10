const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ResellProductSchema = new Schema({
  owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
  isActive: { type: Boolean, default: true },
  name: { type: String, required: true },
  description: String,
  category: { type: String, required: true },
  price: { type: Number, required: true },
  condition: { type: String, default: "Good" },
  phone: { type: String, required: true },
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
  status: { type: String, default: "Available" },
}, { timestamps: true });

module.exports = mongoose.model("ResellProduct", ResellProductSchema);
