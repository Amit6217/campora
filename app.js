const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const cors = require("cors");
const methodOverride = require("method-override");
const cookieParser = require("cookie-parser");
const path = require("path");
require("dotenv").config();

const app = express();

// ====== Routes ======
const authRoutes = require("./routes/auth");
const marketplaceRoutes = require("./routes/marketplace");
const libraryRoutes = require("./routes/library");
const freshersGuideRoutes = require("./routes/freshersguide");
const freelancerRoutes = require("./routes/freelancerRoutes");
const clubsRoutes = require("./routes/clubs");
const botRoutes = require("./routes/bot");
const adminUsersRoutes = require("./routes/adminUsers");

// ====== Cloudinary Config ======
const cloudinary = require("cloudinary").v2;
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ====== Middlewares ======
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// ====== Helmet CSP Settings (Optional) ======
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          "'unsafe-eval'",
          "https://cdn.jsdelivr.net",
          "https://code.jquery.com",
        ],
        styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'", process.env.CORS_ORIGIN],
      },
    },
  })
);

// ====== CORS (Very Important for Cookies) ======
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ,
    credentials: true,
  })
);


// ====== MongoDB Connection ======
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ====== Routes Mounting ======
app.use("/", authRoutes);
app.use("/admin", adminUsersRoutes);
app.use("/admin/marketplace", marketplaceRoutes);
app.use("/admin/freelancer", freelancerRoutes);
app.use("/freelancer", freelancerRoutes);
app.use("/marketplace", marketplaceRoutes);
app.use("/library", libraryRoutes);
app.use("/freshersguide", freshersGuideRoutes);
app.use("/clubs", clubsRoutes);
app.use("/bot", botRoutes);

// ====== Root Route ======
app.get("/", (req, res) => {
  res.status(200).json({ message: "🚀 Welcome to MNIT Hub API" });
});

// ====== 404 Handler ======
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Page not found" });
});

// ====== Global Error Handler ======
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  const message = err.message || "Something went wrong!";
  res.status(status).json({ success: false, message });
});

// ====== Start Server ======
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🌐 Server running on port ${PORT}`));
