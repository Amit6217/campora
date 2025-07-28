const express = require("express");
const router = express.Router();

const ResellProductController = require("../controllers/ResellProductController");
const BookRentalProductController = require("../controllers/BookRentalProductController");
const ProductController = require("../controllers/ProductController");

const isLoggedIn = require("../middleware/isLoggedIn");
const validateProduct = require("../middleware/validateProduct");

const BookRentalProduct = require("../models/BookRentalProduct");
const ResellProduct = require("../models/ResellProduct");
const OurProduct = require("../models/Product");

const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("cloudinary").v2;

// Configure Cloudinary storage for multer
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "mnit-marketplace",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
  },
});
const upload = multer({ storage });

// Marketplace landing page - shows recent items for each category
router.get("/", async (req, res) => {
  try {
    const [books, resellProducts, ourProducts] = await Promise.all([
      BookRentalProduct.find({}).populate("owner", "username").limit(4),
      ResellProduct.find({}).populate("owner", "username").limit(4),
      OurProduct.find({}).limit(4),
    ]);
    res.render("marketplace/market", {
      books,
      resellProducts,
      ourProducts,
      currentUser: req.user,
    });
  } catch (err) {
    console.error("Error loading marketplace:", err);
    res.status(500).send("Error loading marketplace");
  }
});

/////////////////////////
// Resell Products Routes
/////////////////////////

router.get("/resell", ResellProductController.index);
router.get("/resell/create", (req, res) => {
  res.render("marketplace/create", { type: "resell", error: null });
});
router.post(
  "/resell",
  upload.single("image"),
  validateProduct,
  ResellProductController.create
);
router.delete("/resell/:id", ResellProductController.delete);
router.patch("/resell/:id/toggle-active", ResellProductController.toggleActiveStatus);

/////////////////////////
// Book Rentals Routes
/////////////////////////

router.get("/book-rentals", BookRentalProductController.index);
router.get("/book-rentals/create", (req, res) => {
  res.render("marketplace/create", { type: "book", error: null });
});
router.post(
  "/book-rentals",
  upload.single("image"),
  validateProduct,
  BookRentalProductController.create
);
router.delete("/book-rentals/:id", BookRentalProductController.delete);
router.patch("/book-rentals/:id/toggle-active", BookRentalProductController.toggleActiveStatus);


/////////////////////////
// Our Products Routes
/////////////////////////

router.get("/our-products", ProductController.index);
router.get("/our-products/create", ProductController.renderNewForm);
router.post(
  "/our-products",
  isLoggedIn,
  upload.single("image"),
  validateProduct,
  ProductController.create
);
router.delete("/our-products/:id", ProductController.delete);
// For OUR PRODUCTS
// Toggle isActive field of a product
router.patch("/our-products/:id/toggle-active", async (req, res) => {
  try {
    const product = await OurProduct.findById(req.params.id);

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    product.isActive = !product.isActive;
    await product.save();

    res.json({
      success: true,
      message: `Product ${product.isActive ? "activated" : "deactivated"}`,
      updatedProduct: product,
    });
  } catch (err) {
    console.error("Toggle failed:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// Public: Get product by ID (no login required)
router.get("/product/:id", async (req, res) => {
  const { id } = req.params;

  try {
    let product =
      (await OurProduct.findById(id)) ||
      (await BookRentalProduct.findById(id).populate("owner", "username")) ||
      (await ResellProduct.findById(id).populate("owner", "username"));

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Protect all routes below with authentication middleware
router.use(isLoggedIn);

// Marketplace landing page - shows recent items for each category
router.get("/", async (req, res) => {
  try {
    const [books, resellProducts, ourProducts] = await Promise.all([
      BookRentalProduct.find({}).populate("owner", "username").limit(4),
      ResellProduct.find({}).populate("owner", "username").limit(4),
      OurProduct.find({}).limit(4),
    ]);
    res.render("marketplace/market", {
      books,
      resellProducts,
      ourProducts,
      currentUser: req.user,
    });
  } catch (err) {
    console.error("Error loading marketplace:", err);
    res.status(500).send("Error loading marketplace");
  }
});

/////////////////////////
// Resell Products Routes
/////////////////////////

router.get("/resell", ResellProductController.index);
router.get("/resell/create", (req, res) => {
  res.render("marketplace/create", { type: "resell", error: null });
});
router.post(
  "/resell",
  upload.single("image"),
  validateProduct,
  ResellProductController.create
);
router.delete("/resell/:id", ResellProductController.delete);
router.patch("/resell/:id/toggle-active", ResellProductController.toggleActiveStatus);

/////////////////////////
// Book Rentals Routes
/////////////////////////

router.get("/book-rentals", BookRentalProductController.index);
router.get("/book-rentals/create", (req, res) => {
  res.render("marketplace/create", { type: "book", error: null });
});
router.post(
  "/book-rentals",
  upload.single("image"),
  validateProduct,
  BookRentalProductController.create
);
router.delete("/book-rentals/:id", BookRentalProductController.delete);
router.patch("/book-rentals/:id/toggle-active", BookRentalProductController.toggleActiveStatus);


/////////////////////////
// Our Products Routes
/////////////////////////

router.get("/our-products", ProductController.index);
router.get("/our-products/create", ProductController.renderNewForm);
router.post(
  "/our-products",
  isLoggedIn, // <-- add this
  upload.single("image"),
  validateProduct,
  ProductController.create
);
router.delete("/our-products/:id", ProductController.delete);
// For OUR PRODUCTS
// Toggle isActive field of a product
router.patch("/our-products/:id/toggle-active", async (req, res) => {
  try {
    const product = await OurProduct.findById(req.params.id);

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    product.isActive = !product.isActive;
    await product.save();

    res.json({
      success: true,
      message: `Product ${product.isActive ? "activated" : "deactivated"}`,
      updatedProduct: product,
    });
  } catch (err) {
    console.error("Toggle failed:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

module.exports = router;
