const BookRentalProduct = require("../models/BookRentalProduct");

// List all book rental products
module.exports.index = async (req, res) => {
  try {
    const products = await BookRentalProduct.find({}).populate(
      "owner",
      "username email"
    );
    const currentUser = req.user || null;

    const isAdmin = req.user && req.user.role === "admin";
    res.status(200).json({ products, currentUser, isAdmin });
  } catch (err) {
    console.error("Error loading book rentals:", err);
    res.status(500).json({ error: "Error loading book rentals" });
  }
};

// Show a single book rental product
module.exports.show = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await BookRentalProduct.findById(id).populate(
      "owner",
      "username email"
    );

    if (!product) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.status(200).json({ product });
  } catch (err) {
    console.error("Error showing book rental:", err);
    res.status(500).json({ error: "Error loading book rental details" });
  }
};

// Create a new book rental product
module.exports.create = async (req, res) => {
  try {
    const {
      name,
      author,
      description,
      price,
      rentalPeriod,
      phone,
      category,
      isActive,
    } = req.body;
    const missingFields = [];

    if (!name) missingFields.push("Name");
    if (!author) missingFields.push("Author");
    if (!description) missingFields.push("Description");
    if (!price) missingFields.push("Price");
    if (!rentalPeriod) missingFields.push("Rental Period");
    if (!phone) missingFields.push("Contact Number");
    if (!category) missingFields.push("Category");
    if (!isActive) missingFields.push("isActive");
    if (!req.file) missingFields.push("Image");

    if (missingFields.length > 0) {
      return res.status(400).json({
        error: `Missing fields: ${missingFields.join(", ")}`,
      });
    }

    const product = new BookRentalProduct({
      name,
      author,
      description,
      price,
      rentalPeriod,
      phone,
      category,
      isActive,
      imageUrl: req.file.path,
      owner: req.user._id,
    });

    await product.save();
    res
      .status(201)
      .json({ message: "Book rental created successfully", product });
  } catch (err) {
    console.error("Error creating book rental:", err);
    res.status(500).json({ error: "Failed to create book rental" });
  }
};

// Delete a book rental (admin or owner only)
module.exports.delete = async (req, res) => {
  try {
    const product = await BookRentalProduct.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Book not found" });

    const isAdmin = req.user && req.user.role === "admin";

    const isOwner =
      req.user &&
      product.owner &&
      product.owner.toString() === req.user._id.toString();

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    await product.deleteOne();
    res.status(200).json({ message: "Book rental deleted successfully" });
  } catch (err) {
    console.error("Error deleting book rental:", err);
    res.status(500).json({ error: "Error deleting book rental" });
  }
};

exports.toggleActiveStatus = async (req, res) => {
  try {
    const product = await BookRentalProduct.findById(req.params.id);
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
