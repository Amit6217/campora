const ResellProduct = require("../models/ResellProduct");

// Get all resell products
module.exports.index = async (req, res) => {
  try {
    const products = await ResellProduct.find({}).populate(
      "owner",
      "username email"
    );
    // const isAdmin = req.user && req.user.email === process.env.ADMIN_EMAIL;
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

// Get a single resell product by ID
module.exports.show = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await ResellProduct.findById(id).populate(
      "owner",
      "username email"
    );
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.status(200).json({ product });
  } catch (err) {
    console.error("Error loading product:", err);
    res.status(500).json({ error: "Error loading product" });
  }
};

// Create a new resell product
module.exports.create = async (req, res) => {
  try {
    const { name, description, category, price, condition, phone, isActive } =
      req.body;

    const missingFields = [];
    if (!name) missingFields.push("Name");
    if (!category) missingFields.push("Category");
    if (!price) missingFields.push("Price");
    if (!condition) missingFields.push("Condition");
    if (!phone) missingFields.push("Contact Number");
    if (!isActive) missingFields.push("isActive");
    if (!req.file) missingFields.push("Image");

    if (missingFields.length > 0) {
      return res.status(400).json({
        error: `Missing fields: ${missingFields.join(", ")}`,
      });
    }

    const product = new ResellProduct({
      name,
      description,
      category,
      price,
      condition,
      imageUrl: req.file.path,
      phone,
      isActive,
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

    // const isAdmin = req.user && req.user.email === process.env.ADMIN_EMAIL;
    const isAdmin = req.user && req.user.role === "admin";

    const isOwner =
      req.user && product.owner.toString() === req.user._id.toString();

    if (!req.user || (!isAdmin && !isOwner)) {
      return res.status(403).json({
        error:
          "Unauthorized. Only the listing owner or admin can delete this product.",
      });
    }

    await product.deleteOne();
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error("Error deleting resell product:", err);
    res.status(500).json({ error: "Error deleting product" });
  }
};

exports.toggleActiveStatus = async (req, res) => {
  try {
    const product = await ResellProduct.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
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
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};
