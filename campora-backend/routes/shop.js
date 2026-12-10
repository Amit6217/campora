const express = require("express");
const router = express.Router();
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("cloudinary").v2;
const multer = require("multer");

const ShopProduct = require("../models/ShopProduct");
const Order = require("../models/Order");
const isLoggedIn = require("../middleware/isLoggedIn");
const isShopOwner = require("../middleware/isShopOwner");

// Multer storage for Cloudinary
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "campora-shop",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (/^image\/(jpeg|jpg|png|webp)$/.test(file.mimetype)) {
      return cb(null, true);
    }
    return cb(new Error("Only JPEG, PNG, and WebP images are allowed"));
  },
});

// ===== Public: Products =====
router.get("/products", async (req, res) => {
  try {
    const { category } = req.query;
    const query = { isActive: true };
    if (category) query.category = category;
    const products = await ShopProduct.find(query).sort({ createdAt: -1 });
    res.json({ success: true, products });
  } catch (err) {
    console.error("Fetch products error:", err);
    res.status(500).json({ success: false, message: "Failed to load products" });
  }
});

// Admin: list all products (active and inactive)
router.get("/admin/products", isLoggedIn, isShopOwner, async (req, res) => {
  try {
    const products = await ShopProduct.find({}).sort({ createdAt: -1 });
    res.json({ success: true, products });
  } catch (err) {
    console.error("Fetch admin products error:", err);
    res.status(500).json({ success: false, message: "Failed to load admin products" });
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const product = await ShopProduct.findById(req.params.id);
    if (!product || !product.isActive) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching product" });
  }
});

// ===== Orders (Require login) =====
router.post("/orders", isLoggedIn, async (req, res) => {
  try {
    const { items, customerName, hostel, room } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "Cart is empty" });
    }
    if (!customerName || !hostel || !room) {
      return res.status(400).json({ success: false, message: "Missing customer details" });
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const it of items) {
      const doc = await ShopProduct.findById(it.productId);
      if (!doc || !doc.isActive) {
        return res.status(400).json({ success: false, message: `Product unavailable: ${it.productId}` });
      }
      const rawQty = Number(it.quantity ?? 1);
      if (!Number.isFinite(rawQty) || rawQty < 1) {
        return res.status(400).json({ success: false, message: `Invalid quantity for product: ${doc.name}` });
      }
      const quantity = Math.floor(rawQty);
      const subtotal = doc.price * quantity;
      totalAmount += subtotal;
      orderItems.push({
        product: doc._id,
        name: doc.name,
        price: doc.price,
        quantity,
        subtotal,
      });
    }

    // Apply delivery charge if below ₹100
    let finalAmount = totalAmount;
    let deliveryCharge = 0;
    if (totalAmount < 100) {
      deliveryCharge = 20;
      finalAmount += deliveryCharge;
    }

    const rawNumber = process.env.SHOP_OWNER_WHATSAPP || "";
    const digits = String(rawNumber).replace(/\D/g, "");
    if (!digits) {
      return res.status(500).json({
        success: false,
        message: "Shop WhatsApp number (SHOP_OWNER_WHATSAPP) is not configured.",
      });
    }
    const ownerNumber = digits.length === 10 ? `91${digits}` : digits;

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalAmount: finalAmount, // store final amount
      customerName,
      hostel,
      room,
    });

    const lines = [
      `New order from ${customerName}`,
      `Hostel: ${hostel}, Room: ${room}`,
      "",
      ...orderItems.map((oi) => `${oi.name} x${oi.quantity} - ₹${oi.price} = ₹${oi.subtotal}`),
      "",
      ...(deliveryCharge > 0 ? [`Delivery Charges: ₹${deliveryCharge}`] : []),
      `Total: ₹${finalAmount}`,
    ];

    const encoded = encodeURIComponent(lines.join("\n"));
    const waLink = `https://wa.me/${ownerNumber}?text=${encoded}`;

    return res.status(201).json({ success: true, order, whatsappLink: waLink });
  } catch (err) {
    console.error("Order error:", err);
    res.status(500).json({ success: false, message: "Failed to place order" });
  }
});

// ===== Admin (Shop Owner) Product Management =====
router.post("/admin/products", isLoggedIn, isShopOwner, upload.single("image"), async (req, res) => {
  try {
    const { name, description, category, price } = req.body;
    if (!req.file) return res.status(400).json({ success: false, message: "Image is required" });
    const product = await ShopProduct.create({
      name,
      description,
      category,
      price,
      image: req.file.path,
      isActive: true,
    });
    res.status(201).json({ success: true, product });
  } catch (err) {
    console.error("Create product error:", err);
    res.status(500).json({ success: false, message: "Failed to create product" });
  }
});

router.put("/admin/products/:id", isLoggedIn, isShopOwner, upload.single("image"), async (req, res) => {
  try {
    const { name, description, category, price, isActive } = req.body;
    const update = {};
    if (name !== undefined) update.name = name;
    if (description !== undefined) update.description = description;
    if (category !== undefined) update.category = category;
    if (price !== undefined) update.price = price;
    if (isActive !== undefined) update.isActive = isActive;
    if (req.file) update.image = req.file.path;
    const product = await ShopProduct.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to update product" });
  }
});

router.delete("/admin/products/:id", isLoggedIn, isShopOwner, async (req, res) => {
  try {
    const product = await ShopProduct.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to delete product" });
  }
});

// ===== Admin (Shop Owner) Order Management =====
router.get("/admin/orders", isLoggedIn, isShopOwner, async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    console.error("Fetch orders error:", err);
    res.status(500).json({ success: false, message: "Failed to load orders" });
  }
});

router.patch("/admin/orders/:id/status", isLoggedIn, isShopOwner, async (req, res) => {
  try {
    const { status } = req.body;
    if (!["pending", "confirmed", "cancelled"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid order status" });
    }
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    res.json({ success: true, order });
  } catch (err) {
    console.error("Update order status error:", err);
    res.status(500).json({ success: false, message: "Failed to update order status" });
  }
});

module.exports = router;


