import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // Add this import

const ProductCard = ({ product, isRental = false }) => {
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
        </div>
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

const AllOurProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [showInactive, setShowInactive] = useState(false); // admin toggle

  const navigate = useNavigate();

  const fetchProducts = () => {
    setLoading(true);
    axios
      .get(`${process.env.REACT_APP_BACKEND_URL}/admin/marketplace/our-products`, {
        withCredentials: true,
      })
      .then((res) => {
        setProducts(Array.isArray(res.data) ? res.data : res.data.data || []);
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

  return (
    <div>
      {/* Hero Header */}
      <header className="marketplace-hero-section">
        <div className="container">
          <h1>Our Products</h1>
          <p className="mnit-subtitle">
            Discover exclusive products available for MNIT students
          </p>
          <p>Browse, buy, and connect with sellers on campus</p>
          <div className="d-flex gap-3 justify-content-center mt-4">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/marketplace/resell-item")}
            >
              Go to Resell Section{" "}
              <i className="fas fa-exchange-alt ms-2"></i>
            </button>
            <button
              className="btn btn-warning text-white"
              onClick={() => navigate("/marketplace/book")}
            >
              Go to Book Rental Section <i className="fas fa-book ms-2"></i>
            </button>
          </div>
        </div>
      </header>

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
                    />
                  ))}
              </div>
            )}
          </>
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

export default AllOurProduct;
