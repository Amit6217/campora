const ResellProduct = require('../models/ResellProduct');
const BookRentalProduct = require('../models/BookRentalProduct');

module.exports = async function isOwner(req, res, next) {
  try {
    let product;

    if (req.baseUrl.includes('resell')) {
      product = await ResellProduct.findById(req.params.id);
    } else if (req.baseUrl.includes('book-rentals')) {
      product = await BookRentalProduct.findById(req.params.id);
    }

    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    // Ensure req.user exists from JWT middleware
    if (!req.user || product.owner.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized access' });
    }

    req.product = product;
    next();
  } catch (err) {
    console.error('Ownership check failed:', err);
    res.status(500).json({ success: false, message: 'Error checking ownership' });
  }
};
