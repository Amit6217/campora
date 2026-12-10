const express = require("express");
const router = express.Router();

const ResellProductController = require("../controllers/ResellProductController");
const BookRentalProductController = require("../controllers/BookRentalProductController");
const ProductController = require("../controllers/ProductController");

const isLoggedIn = require("../middleware/isLoggedIn");
const isAdmin = require("../middleware/isAdmin");
const validateProduct = require("../middleware/validateProduct");

const BookRentalProduct = require("../models/BookRentalProduct");
const ResellProduct = require("../models/ResellProduct");
const OurProduct = require("../models/Product");

const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("cloudinary").v2;

// Configure Cloudinary storage for multer
const storage2 = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "mnit-marketplace",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
  },
});
const upload2 = multer({
  storage: storage2,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (/^image\/(jpeg|jpg|png|webp)$/.test(file.mimetype)) {
      return cb(null, true);
    }
    return cb(new Error("Only JPEG, PNG, and WebP images are allowed"));
  },
});

/**
 * Creates a toggle-active handler that restricts updates to the product owner or an admin.
 */
function createToggleActiveHandler(Model) {
  return async (req, res) => {
    try {
      const product = await Model.findById(req.params.id);
      if (!product) {
        return res.status(404).json({ success: false, message: "Product not found" });
      }

      const userIsAdmin =
        req.user && (req.user.role === "admin" || req.user.email === process.env.ADMIN_EMAIL);
      const userIsOwner =
        req.user && product.owner && product.owner.toString() === req.user._id.toString();

      if (!userIsAdmin && !userIsOwner) {
        return res.status(403).json({ success: false, message: "Unauthorized" });
      }

      product.isActive = !product.isActive;
      await product.save();

      return res.status(200).json({
        success: true,
        message: `Product ${product.isActive ? "activated" : "deactivated"}`,
        updatedProduct: product,
      });
    } catch (err) {
      console.error("Toggle failed:", err);
      return res.status(500).json({ success: false, message: "Internal server error" });
    }
  };
}

// Public: Get product by ID (no login required)
router.get("/product/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const product =
      (await OurProduct.findById(id).populate("owner", "name email phone")) ||
      (await BookRentalProduct.findById(id).populate("owner", "name email phone")) ||
      (await ResellProduct.findById(id).populate("owner", "name email phone"));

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

// Resell Products Routes
router.get("/resell", ResellProductController.index);
router.post(
  "/resell",
  upload2.array("images", 4),
  validateProduct,
  ResellProductController.create
);
router.delete("/resell/:id", ResellProductController.delete);
router.patch("/resell/:id/toggle-active", createToggleActiveHandler(ResellProduct));

// Book Rentals Routes
router.get("/book-rentals", BookRentalProductController.index);
router.post(
  "/book-rentals",
  upload2.array("images", 4),
  validateProduct,
  BookRentalProductController.create
);
router.delete("/book-rentals/:id", BookRentalProductController.delete);
router.patch("/book-rentals/:id/toggle-active", createToggleActiveHandler(BookRentalProduct));

// Our Products Routes (admin-managed creation)
router.get("/our-products", ProductController.index);
router.post(
  "/our-products",
  isAdmin,
  upload2.array("images", 4),
  validateProduct,
  ProductController.create
);
router.delete("/our-products/:id", ProductController.delete);
router.patch("/our-products/:id/toggle-active", createToggleActiveHandler(OurProduct));

module.exports = router;
