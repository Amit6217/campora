import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const ProductCard = ({
  product,
  isRental = false,
  currentUser = null,
  onDeleteClick,
  onToggleActive = () => { },
}) => {
  const isOwner = currentUser && product.owner?._id === currentUser._id;

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.imageUrl} alt={product.name} />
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

          {isOwner && (
            <span
              style={{
                cursor: "pointer",
                color: `${product.isActive ? "#1fd655" : "red"}`,
                fontSize: "1.5rem",
              }}
              onClick={() => {
                console.log("Toggling status for", product._id);
                onToggleActive(product._id);
              }}
              title={product.isActive ? "Hide from Public" : "Show to Public"}
            >
              {product.isActive ? <FaEye /> : <FaEyeSlash />}
            </span>
          )}
        </div>

        {isOwner && (
          <div className="mt-2">
            <button
              onClick={() => {
                console.log("Clicked delete for:", product._id);
                onDeleteClick(product._id);
              }}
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

const faqItems = [
  {
    id: "faq1",
    question: "What can I do on the MNIT Marketplace?",
    answer:
      "You can buy, sell, rent, or resell products and services within the MNIT community. Explore our products, book rentals, and resell sections to find what you need or list your own items!",
  },
  {
    id: "faq2",
    question: "How do I list a product or book for rent?",
    answer:
      'Just click on the "List a Product" or "Rent a Book" button in the relevant section, fill out the form, and your listing will appear for others to see and contact you.',
  },
  {
    id: "faq3",
    question: "Is the marketplace safe and exclusive to MNIT?",
    answer:
      "Yes! Only MNIT students and staff can access and list on the marketplace. All users are verified, and transactions are encouraged to be done on campus for safety.",
  },
  {
    id: "faq4",
    question: "How do I contact a seller or buyer?",
    answer:
      "Each listing has WhatsApp and sometimes Instagram links. Click to connect directly and discuss your needs or offers!",
  },
];

const AllBook = () => {
  const [products, setProducts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [selectedProductId, setSelectedProductId] = useState(null);

  const navigate = useNavigate();

  const fetchProducts = () => {
    setLoading(true);
    axios
      .get(`${process.env.REACT_APP_BACKEND_URL}/admin/marketplace/book-rentals`, {
        withCredentials: true,
      })
      .then((res) => {
        console.log("Fetched products:", res.data.products);
        setProducts(res.data.products || []);
        setCurrentUser(res.data.currentUser || null);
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
    console.log("Attempting to delete product:", selectedProductId);

    setDeletingId(selectedProductId);
    setError(null);
    setSuccessMessage("");

    try {
      const response = await axios.delete(
        `${process.env.REACT_APP_BACKEND_URL}/admin/marketplace/book-rentals/${selectedProductId}`,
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
        `${process.env.REACT_APP_BACKEND_URL}/admin/marketplace/book-rentals/${productId}/toggle-active`,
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

  const myBooks = useMemo(() => {
    return currentUser
      ? products.filter((p) => p.owner?._id === currentUser._id)
      : [];
  }, [products, currentUser]);

  const allBooks = useMemo(() => {
    return products.filter((p) => p.isActive);
  }, [products]);

  return (
    <div>
      {/* Hero Header */}
      <header className="marketplace-hero-section">
        <div className="container">
          <h1>Book MarketPlace</h1>
          <p className="mnit-subtitle">
            Discover Books available for Renting
          </p>
          <p>Browse, buy, and connect with sellers on campus</p>
          <div className="d-flex gap-3 justify-content-center mt-4">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/marketplace/our-products")}
            >
              Go to our Products Section{" "}
              <i className="fas fa-exchange-alt ms-2"></i>
            </button>
            <button
              className="btn btn-warning text-white"
              onClick={() => navigate("/marketplace/resell-item")}
            >
              Go to Resell Section <i className="fas fa-book ms-2"></i>
            </button>
          </div>
        </div>
      </header>

      <div className="container py-5">
        <h1 className="mb-4">Book Marketplace</h1>

        {loading ? (
          <p>Loading books...</p>
        ) : (
          <>
            {successMessage && (
              <div className="alert alert-success">{successMessage}</div>
            )}
            {error && <div className="alert alert-danger">{error}</div>}

            {currentUser && (
              <>
                <h3 className="mb-3">📚 My Uploaded Books</h3>
                {myBooks.length === 0 ? (
                  <p>You haven't uploaded any books yet.</p>
                ) : (
                  <div className="marketplace-grid mb-5">
                    {myBooks.map((product) => (
                      <ProductCard
                        key={product._id}
                        product={product}
                        isRental
                        currentUser={currentUser}
                        onDeleteClick={setSelectedProductId}
                        onToggleActive={toggleActiveStatus}
                      />
                    ))}
                  </div>
                )}
              </>
            )}

            <h3 className="mb-3">📦 All Books</h3>
            {allBooks.length === 0 ? (
              <p>No books available.</p>
            ) : (
              <div className="marketplace-grid">
                {allBooks.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    isRental
                    currentUser={currentUser}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* Delete Confirmation Popup */}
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

        {/* How It Works Section */}
        <section className="bg-light py-5">
          <div className="container">
            <h2 className="text-center mb-5">How It Works</h2>
            <div className="row g-4">
              <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center p-4">
                    <div className="display-4 text-primary mb-3">
                      <i className="fas fa-search"></i>
                    </div>
                    <h3 className="h5 mb-3">Browse Items</h3>
                    <p className="text-muted mb-0">
                      Find what you need from thousands of listings
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center p-4">
                    <div className="display-4 text-success mb-3">
                      <i className="fab fa-whatsapp"></i>
                    </div>
                    <h3 className="h5 mb-3">Contact Seller</h3>
                    <p className="text-muted mb-0">
                      Chat directly with sellers via WhatsApp
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center p-4">
                    <div className="display-4 text-info mb-3">
                      <i className="fas fa-handshake"></i>
                    </div>
                    <h3 className="h5 mb-3">Meet & Buy</h3>
                    <p className="text-muted mb-0">
                      Meet on campus and complete the transaction
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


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
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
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

        .gap-2 > * {
          margin-left: 8px;
        }

        .gap-2 > *:first-child {
          margin-left: 0;
        }
      `}</style>
      </div>
      {/* FAQ Section */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow border-0 rounded-4">
              <div className="card-body p-4">
                <h3
                  className="fw-bold mb-3 text-center"
                  style={{ color: "#141E61" }}
                >
                  Want to know about us?{" "}
                  <span style={{ color: "#FFC107" }}>Check it out!</span>
                </h3>
                <div className="accordion accordion-flush" id="faqAccordion">
                  {faqItems.map((item) => (
                    <div key={item.id} className="accordion-item">
                      <h2
                        className="accordion-header"
                        id={`${item.id}-heading`}
                      >
                        <button
                          className="accordion-button collapsed fw-semibold"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#${item.id}`}
                          aria-expanded="false"
                          aria-controls={item.id}
                        >
                          {item.question}
                        </button>
                      </h2>
                      <div
                        id={item.id}
                        className="accordion-collapse collapse"
                        aria-labelledby={`${item.id}-heading`}
                        data-bs-parent="#faqAccordion"
                      >
                        <div className="accordion-body">{item.answer}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <link rel="stylesheet" href="/css/market.css" />
    </div>
  );
};

export default AllBook;
