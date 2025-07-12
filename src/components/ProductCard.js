import React from "react";

const ProductCard = ({
  product,
  isRental = false,
  onDelete,
  isAdmin = false,
  currentUser = null,
}) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.imageUrl} alt={product.name} />
        <span className="category-badge">
          {isRental ? "Book" : product.category || "Resell"}
        </span>
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        <p className="description">{product.description}</p>
        <div className="price">
          ₹{product.price}
          {isRental && product.rentalPeriod ? ` (/${product.rentalPeriod})` : ""}
        </div>
        <a
          href={`https://wa.me/${product.phone}`}
          className="btn btn-outline-success contact-seller"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-whatsapp me-2"></i>Contact Seller
        </a>
        {(isAdmin || (currentUser && product.owner?._id === currentUser._id)) && (
          <div className="mt-2">
            <button
              onClick={() => onDelete?.(product._id)}
              className="btn btn-danger btn-sm w-100"
            >
              <i className="fas fa-trash me-1"></i>Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
