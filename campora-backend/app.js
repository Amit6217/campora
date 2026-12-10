const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const methodOverride = require("method-override");
const cookieParser = require("cookie-parser");
const path = require("path");
const keepAlive = require("./utils/keepalive");
require("dotenv").config();

const isLoggedIn = require("./middleware/isLoggedIn");
const isAdmin = require("./middleware/isAdmin");

const app = express();

// ====== Routes ======
const authRoutes = require("./routes/auth");
const marketplaceRoutes = require("./routes/marketplace");
const freelancerRoutes = require("./routes/freelancer");
const botRoutes = require("./routes/bot");
const adminUsersRoutes = require("./routes/adminUsers");
const shopRoutes = require("./routes/shop");

// ====== Cloudinary Config ======
const cloudinary = require("cloudinary").v2;
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});



// ====== Middlewares ======
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// ====== CORS (Very Important for Cookies) ======
const allowedOrigins = [
  process.env.CORS_ORIGIN,
  "https://campora.co.in",
  "https://campora.netlify.app",
  "http://localhost:3000",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like mobile apps, curl, Postman)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// ====== MongoDB Connection ======
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ====== Rate Limiters ======
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many auth requests, please try again later." },
});

const botLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { reply: "Too many messages sent. Please wait a minute and try again." },
});

app.use(["/login", "/register", "/verify-otp", "/resend-otp", "/forgot-password", "/reset-password"], authLimiter);

// ====== Routes Mounting ======
app.use("/", authRoutes);
app.use("/admin", adminUsersRoutes);
app.use("/admin/marketplace", isLoggedIn, isAdmin, marketplaceRoutes);
app.use("/admin/freelancer", freelancerRoutes);
app.use("/freelancer", freelancerRoutes);
app.use("/marketplace", marketplaceRoutes);
app.use("/bot", botLimiter, botRoutes);
app.use("/shop", shopRoutes);

// ====== Root Route ======
app.get("/", (req, res) => {
  res.status(200).json({ message: "🚀 Welcome to Campora API" });
});

app.get("/ping", (req, res) => {
  res.status(200).json({ message: "pong" });
});

// ====== 404 Handler ======
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Page not found" });
});

// ====== Global Error Handler ======
app.use((err, req, res, next) => {
  const status = err.name === "MulterError" ? 400 : err.statusCode || 500;
  const message = err.message || "Something went wrong!";
  res.status(status).json({ success: false, message });
});

// ====== Start Server ======
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  keepAlive();
});