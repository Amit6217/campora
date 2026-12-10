const ResellProduct = require("../models/ResellProduct");

function parseIsActive(value) {
  if (value === undefined || value === null || value === "") return true;
  if (typeof value === "boolean") return value;
  return String(value).toLowerCase() === "true";
}

// Get all resell products
module.exports.index = async (req, res) => {
  try {
    const products = await ResellProduct.find({}).populate(
      "owner",
      "name email phone"
    );
    const isAdmin = req.user && req.user.role === "admin";

    res.status(200).json({
      resellProducts: products,
      currentUser: req.user || null,
      isAdmin,
    });
  } catch (err) {
    console.error("Error loading resell products:", err);
    res.status(500).json({ error: "Error loading resell products" });
  }
};

// Create a new resell product
module.exports.create = async (req, res) => {
  try {
    const { name, description, category, price, condition, phone, isActive } = req.body;

    const missingFields = [];
    if (!name) missingFields.push("Name");
    if (!category) missingFields.push("Category");
    if (price === undefined || price === "") missingFields.push("Price");
    if (!condition) missingFields.push("Condition");
    if (!phone) missingFields.push("Contact Number");

    // Handling multiple image uploads
    const imagePaths = req.files ? req.files.map(file => file.path) : [];
    if (imagePaths.length < 1 || imagePaths.length > 4) {
      missingFields.push("Between 1 and 4 Images");
    }

    if (missingFields.length > 0) {
      return res.status(400).json({
        error: `Missing or invalid fields: ${missingFields.join(", ")}`,
      });
    }

    const product = new ResellProduct({
      name,
      description,
      category,
      price: Number(price),
      condition,
      images: imagePaths,
      phone,
      isActive: parseIsActive(isActive),
      owner: req.user._id,
    });

    await product.save();
    res.status(201).json({ message: "Product created successfully", product });
  } catch (err) {
    console.error("Error creating resell product:", err);
    res.status(500).json({ error: "Failed to create product" });
  }
};

// Delete a resell product
module.exports.delete = async (req, res) => {
  try {
    const product = await ResellProduct.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    const isAdmin = req.user && req.user.role === "admin";
    const isOwner = req.user && product.owner.toString() === req.user._id.toString();

    if (!req.user || (!isAdmin && !isOwner)) {
      return res.status(403).json({
        error: "Unauthorized. Only the listing owner or admin can delete this product.",
      });
    }

    await product.deleteOne();
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error("Error deleting resell product:", err);
    res.status(500).json({ error: "Error deleting product" });
  }
};

// Toggle product active status
exports.toggleActiveStatus = async (req, res) => {
  try {
    const product = await ResellProduct.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    product.isActive = !product.isActive;
    await product.save();

    return res.status(200).json({
      success: true,
      message: "Product status updated",
      updatedProduct: product,
    });
  } catch (error) {
    console.error("Toggle error:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};
