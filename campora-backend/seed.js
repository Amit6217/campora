/**
 * Development database seed script for Campora contributors.
 * Usage:
 *   npm run seed
 *   node seed.js --reset   (clears seeded collections first in non-production)
 */
require("dotenv").config();
const mongoose = require("mongoose");

const User = require("./models/User");
const ShopProduct = require("./models/ShopProduct");
const OurProduct = require("./models/Product");
const BookRentalProduct = require("./models/BookRentalProduct");
const ResellProduct = require("./models/ResellProduct");
const Freelancer = require("./models/Freelancer");

if (process.env.NODE_ENV === "production") {
  console.error("❌ Refusing to run seed script in production.");
  process.exit(1);
}

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/campora_dev";
const shouldReset = process.argv.includes("--reset");

async function ensureUser({ email, name, department, year, phone, role, password }) {
  const existing = await User.findOne({ email });
  if (existing) return existing;
  const user = new User({
    email,
    name,
    department,
    year,
    phone,
    role,
    isVerified: true,
  });
  await User.register(user, password);
  return user;
}

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log("✅ Connected to MongoDB for seeding");

  if (shouldReset) {
    console.log("⚠️ Resetting collections...");
    await Promise.all([
      ShopProduct.deleteMany({}),
      OurProduct.deleteMany({}),
      BookRentalProduct.deleteMany({}),
      ResellProduct.deleteMany({}),
      Freelancer.deleteMany({}),
    ]);
  }

  const student = await ensureUser({
    email: "student@mnit.ac.in",
    name: "Demo Student",
    department: "CSE",
    year: 2024,
    phone: "9876543210",
    role: "user",
    password: "password123",
  });

  await ensureUser({
    email: "shopowner@mnit.ac.in",
    name: "Demo Shop Owner",
    department: "Others",
    year: 2023,
    phone: "9876543211",
    role: "shopowner",
    password: "password123",
  });

  const admin = await ensureUser({
    email: "admin@mnit.ac.in",
    name: "Demo Admin",
    department: "CSE",
    year: 2023,
    phone: "9876543212",
    role: "admin",
    password: "password123",
  });

  const placeholderImg = "https://via.placeholder.com/600x400?text=Campora+Sample";

  if ((await ShopProduct.countDocuments()) === 0) {
    await ShopProduct.insertMany([
      {
        name: "A4 Spiral Notebook (300 pages)",
        description: "Ruled notebook for engineering lectures",
        category: "stationery item",
        price: 75,
        image: placeholderImg,
        isActive: true,
      },
      {
        name: "Instant Masala Noodles Pack",
        description: "Late-night hostel study snack",
        category: "snack item",
        price: 45,
        image: placeholderImg,
        isActive: true,
      },
    ]);
  }

  if ((await OurProduct.countDocuments()) === 0) {
    await OurProduct.create({
      name: "MNIT Campora Hoodie",
      description: "Official campus winter hoodie",
      images: [placeholderImg],
      price: 799,
      phone: "9876543212",
      category: "Hoodies",
      isActive: true,
      owner: admin._id,
    });
  }

  if ((await BookRentalProduct.countDocuments()) === 0) {
    await BookRentalProduct.create({
      name: "Introduction to Algorithms (CLRS)",
      author: "Cormen, Leiserson, Rivest, Stein",
      description: "Clean condition, helpful for DSA courses",
      price: 150,
      rentalPeriod: "Semester",
      images: [placeholderImg],
      category: "Academics",
      phone: "9876543210",
      isActive: true,
      owner: student._id,
    });
  }

  if ((await ResellProduct.countDocuments()) === 0) {
    await ResellProduct.create({
      name: "Casio fx-991EX Scientific Calculator",
      description: "Used for 2 semesters, works like new",
      category: "Electronics",
      price: 650,
      condition: "Like New",
      images: [placeholderImg],
      phone: "9876543210",
      isActive: true,
      owner: student._id,
    });
  }

  if ((await Freelancer.countDocuments()) === 0) {
    await Freelancer.create({
      name: "Aarav Sharma",
      tagline: "React & Node.js full-stack projects",
      experience: 12,
      phone: "9876543213",
      instagram: "aarav_dev",
      category: "development",
      status: "approved",
      email: "aarav@mnit.ac.in",
    });
  }

  console.log("✅ Seed completed. Demo accounts (password: password123):");
  console.log("   - student@mnit.ac.in (role: user)");
  console.log("   - shopowner@mnit.ac.in (role: shopowner)");
  console.log("   - admin@mnit.ac.in (role: admin)");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
