module.exports = function isShopOwner(req, res, next) {
  if (req.user && req.user.role === "shopowner") {
    return next();
  }
  return res.status(403).json({ success: false, message: "Access denied: Shop owners only" });
};


