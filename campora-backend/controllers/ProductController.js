const OurProduct = require("../models/Product");

function parseIsActive(value) {
  if (value === undefined || value === null || value === "") return true;
  if (typeof value === "boolean") return value;
  return String(value).toLowerCase() === "true";
}

// List all products for the Our Products section
module.exports.index = async (req, res) => {
  try {
    const products = await OurProduct.find({}).sort({ createdAt: -1 });
    res.status(200).json({ success: true, products });
  } catch (err) {
    console.error("Error loading products:", err);
    res.status(500).json({ success: false, error: "Error loading our products" });
  }
};

// Create a new product listing
module.exports.create = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, error: "Unauthorized: Please log in." });
    }

    const { name, description, price, phone, category, isActive } = req.body;
    const missingFields = [];
    if (!name) missingFields.push("Name");
    if (!description) missingFields.push("Description");
    if (price === undefined || price === "") missingFields.push("Price");
    if (!phone) missingFields.push("Contact Number");
    if (!category) missingFields.push("Category");

    const imagePaths = req.files ? req.files.map((file) => file.path) : [];
    if (imagePaths.length < 1 || imagePaths.length > 4) {
      missingFields.push("Between 1 and 4 Images");
    }

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        error: `Missing fields: ${missingFields.join(", ")}`,
      });
    }

    const product = new OurProduct({
      name,
      description,
      images: imagePaths,
      price: Number(price),
      phone,
      category,
      isActive: parseIsActive(isActive),
      owner: req.user._id,
    });

    await product.save();
    res.status(201).json({ success: true, message: "Product created successfully", product });
  } catch (err) {
    console.error("Error creating Our Product:", err);
    res.status(500).json({ success: false, error: "Failed to create Our Product" });
  }
};

// Delete a product (admin or owner only)
module.exports.delete = async (req, res) => {
  try {
    const product = await OurProduct.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, error: "Product not found" });
    }

    const isAdmin =
      req.user &&
      (req.user.role === "admin" || req.user.email === process.env.ADMIN_EMAIL);
    const isOwner =
      req.user &&
      product.owner &&
      product.owner.toString() === req.user._id.toString();

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ success: false, error: "Unauthorized" });
    }

    await product.deleteOne();
    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (err) {
    console.error("Error deleting product:", err);
    res.status(500).json({ success: false, error: "Error deleting product" });
  }
};
