/**
 * Validates flat req.body fields for marketplace listings after Multer parses multipart form data.
 */
module.exports = (req, res, next) => {
  const { name, category, price, phone, condition, rentalPeriod, author } = req.body;
  const errors = [];

  if (!name || !String(name).trim()) errors.push("Name is required");
  if (!category || !String(category).trim()) errors.push("Category is required");

  const numPrice = Number(price);
  if (price === undefined || price === "" || !Number.isFinite(numPrice) || numPrice < 0) {
    errors.push("Valid non-negative price is required");
  }

  if (!phone || !/^[0-9]{10}$/.test(String(phone).trim())) {
    errors.push("Phone number must be 10 digits");
  }

  if (req.path.includes("resell") && (!condition || !String(condition).trim())) {
    errors.push("Condition is required for resell items");
  }

  if (req.path.includes("book-rentals")) {
    if (!rentalPeriod || !String(rentalPeriod).trim()) {
      errors.push("Rental period is required for book rentals");
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: errors.join(", "),
      message: errors.join(", "),
    });
  }

  next();
};
