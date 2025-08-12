const OurProduct = require("../models/Product");

// List all products for the Our Products section
module.exports.index = async (req, res) => {
  try {
    const products = await OurProduct.find({}).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    console.error("Error loading products:", err);
    res.status(500).send("Error loading our products");
  }
};

// Create a new product listing
module.exports.create = async (req, res) => {
  try {
    // Check if user is authenticated
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized: Please log in." });
    }

    const { name, description, price, phone, category, isActive } = req.body;
    const missingFields = [];
    if (!name) missingFields.push("Name");
    if (!description) missingFields.push("Description");
    if (!price) missingFields.push("Price");
    if (!phone) missingFields.push("Contact Number");
    if (!category) missingFields.push("Category");
    if (!isActive) missingFields.push("isActive");
    // Handling multiple image uploads
    const imagePaths = req.files ? req.files.map(file => file.path) : [];
    if (imagePaths.length < 1 || imagePaths.length > 4) {
      missingFields.push("Between 1 and 4 Images");
    }

    if (missingFields.length > 0) {
      return res.status(400).render("marketplace/create", {
        type: "our-product",
        error: `Missing fields: ${missingFields.join(", ")}`,
      });
    }

    const product = new OurProduct({
      name,
      description,
      images:imagePaths,
      price,
      phone,
      category,
      isActive,
      owner: req.user._id,
    });

    await product.save();
    res
      .status(201)
      .json({ message: "Product created successfully", product });
  } catch (err) {
    console.error("Error creating Our Product:", err);
    res.status(500).json({ error: "Failed to Our Product" });
  }
};

// Delete a product (admin or owner only)
module.exports.delete = async (req, res) => {
  try {
    const product = await OurProduct.findById(req.params.id);
    if (!product) return res.status(404).send("Product not found");

    const isAdmin = req.user && req.user.email === process.env.ADMIN_EMAIL;
    const isOwner =
      req.user &&
      product.owner &&
      product.owner.toString() === req.user._id.toString();

    if (!isAdmin && !isOwner) return res.status(403).send("Unauthorized");

    await product.deleteOne();
    res.status(200).json({ message: "Product deleted successfully" }); // ✅ JSON instead of redirect
  } catch (err) {
    console.error("Error deleting product:", err);
    res.status(500).send("Error deleting product");
  }
};

// Render the new product form
module.exports.renderNewForm = (req, res) => {
  res.render("marketplace/create", { type: "our-product", error: null });
};
