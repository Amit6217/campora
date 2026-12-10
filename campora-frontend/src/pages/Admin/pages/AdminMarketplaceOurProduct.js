import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

const ProductCard = ({
  product,
  isRental = false,
  onDeleteClick,
  isAdmin = false,
  currentUser = null,
  onToggleActive,
}) => {
  const [, ] = useState(product.isActive);

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.images[0]} alt={product.name} />
        <span className="category-badge">
          {isRental ? "Book" : product.category || "Resell"}
        </span>
      </div>
      <div className="product-info">
        <h3 className="product-title" style={{ color: "#1a237e" }}>
          {product.name}
        </h3>
        <p className="description">{product.description}</p>
        <div className="price" style={{ color: "#FFC107" }}>
          ₹{product.price}
          {isRental && product.rentalPeriod
            ? ` (/${product.rentalPeriod})`
            : ""}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a
            href={`https://wa.me/${product.phone}`}
            className="btn btn-outline-success contact-seller"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-whatsapp me-2"></i>Contact Seller
          </a>
          <span
            style={{
              cursor: "pointer",
              color: `${product.isActive ? "#1fd655" : "red"}`,
              fontSize: "1.5rem",
            }}
            onClick={onToggleActive}
          >
            {product.isActive ? <FaEye /> : <FaEyeSlash />}
          </span>
        </div>
        {(isAdmin ||
          (currentUser && product.owner?._id === currentUser._id)) && (
          <div className="mt-2">
            <button
              onClick={() => onDeleteClick(product._id)}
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

const AdminMarketplaceOurProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [showInactive, setShowInactive] = useState(true); // admin toggle

  const fetchProducts = () => {
    setLoading(true);
    axios
      .get(`${process.env.REACT_APP_BACKEND_URL}/admin/marketplace/our-products`, {
        withCredentials: true,
      })
      .then((res) => {
        setProducts(
          Array.isArray(res.data)
            ? res.data
            : res.data.products || res.data.data || []
        );
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load products.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async () => {
    if (!selectedProductId) return;

    setDeletingId(selectedProductId);
    setError(null);
    setSuccessMessage("");

    try {
      const response = await axios.delete(
        `${process.env.REACT_APP_BACKEND_URL}/admin/marketplace/our-products/${selectedProductId}`,
        { withCredentials: true }
      );

      if (response.status === 200) {
        setProducts((prev) => prev.filter((p) => p._id !== selectedProductId));
        setSuccessMessage("Product deleted successfully.");
      } else {
        setError("Failed to delete product.");
      }
    } catch (err) {
      console.error("Delete failed:", err);
      setError("Delete failed. Please try again.");
    } finally {
      setDeletingId(null);
      setSelectedProductId(null);
    }
  };

  const toggleActiveStatus = async (productId) => {
    try {
      const res = await axios.patch(
        `${process.env.REACT_APP_BACKEND_URL}/admin/marketplace/our-products/${productId}/toggle-active`,
        {},
        { withCredentials: true }
      );

      if (res.data.success) {
        const updated = res.data.updatedProduct;
        setProducts((prev) =>
          prev.map((p) => (p._id === updated._id ? updated : p))
        );
      }
    } catch (error) {
      console.error("Toggle error:", error);
    }
  };

  return (
    <div className="container py-5">
      <h1 className="mb-4">Our Products</h1>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <>
          {successMessage && (
            <div className="alert alert-success">{successMessage}</div>
          )}
          {error && <div className="alert alert-danger">{error}</div>}

          <div className="mb-3">
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => setShowInactive((prev) => !prev)}
            >
              {showInactive
                ? "Hide Inactive Products"
                : "Show Inactive Products"}
            </button>
          </div>

          {products.length === 0 ? (
            <p>No products found.</p>
          ) : (
            <div className="marketplace-grid">
              {products
                .filter((product) => showInactive || product.isActive)
                .map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    isAdmin={true}
                    onDeleteClick={setSelectedProductId}
                    onToggleActive={() => toggleActiveStatus(product._id)}
                  />
                ))}
            </div>
          )}
        </>
      )}

      {/* Delete Confirmation Modal */}
      {selectedProductId && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h4>Confirm Deletion</h4>
            <p>Are you sure you want to delete this product?</p>
            <div className="d-flex justify-content-end gap-2">
              <button
                className="btn btn-secondary"
                onClick={() => setSelectedProductId(null)}
                disabled={deletingId}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={deletingId}
              >
                {deletingId ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CSS */}
      <style>{`
        .marketplace-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .product-card {
          border: 1px solid #ddd;
          padding: 16px;
          border-radius: 12px;
          background: #fff;
          transition: all 0.3s ease;
        }

        .product-card:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }

        .product-image img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          border-radius: 8px;
          display: relative;
        }

        .product-image {
          position: relative;
        }

        .category-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background-color: #f4b400;
          color: #fff;
          font-size: 0.75rem;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 12px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
          z-index: 10;
        }

        .product-info {
          margin-top: 12px;
        }

        .product-title {
          font-size: 1.2rem;
          margin-bottom: 0.5rem;
        }

        .description {
          font-size: 0.95rem;
          margin-bottom: 0.75rem;
        }

        .price {
          font-weight: bold;
          margin-bottom: 0.75rem;
        }

        .modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0, 0, 0, 0.4);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

        .modal-box {
          background: #fff;
          padding: 24px;
          border-radius: 8px;
          max-width: 400px;
          width: 90%;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        }

        .modal-box h4 {
          margin-bottom: 12px;
        }

        .gap-2 > * {
          margin-left: 8px;
        }

        .gap-2 > *:first-child {
          margin-left: 0;
        }
      `}</style>
    </div>
  );
};

export default AdminMarketplaceOurProduct;
