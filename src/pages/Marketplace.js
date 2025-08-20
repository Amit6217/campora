import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const MarketPlace = () => {
  const [currentUser, setCurrentUser] = useState(null); // You can set from auth later
  const [isAdmin, setIsAdmin] = useState(false); // You can update this from auth later

  const [ourProducts, setOurProducts] = useState([]);
  const [books, setBooks] = useState([]);
  const [resellProducts, setResellProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const location = useLocation();
  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage || ""
  );

  const navigate = useNavigate();

  const handleAddBook = () => {
    navigate("/marketplace/add?type=book");
  };

  const handleAddResellItem = () => {
    navigate("/marketplace/add?type=resell");
  };

  const fetchAllProducts = async () => {
    setLoading(true);
    setError("");

    try {
      const [ourRes, bookRes, resellRes] = await Promise.all([
        axios.get(
          `${process.env.REACT_APP_BACKEND_URL}/marketplace/our-products`,
          {
            withCredentials: true,
          }
        ),
        axios.get(
          `${process.env.REACT_APP_BACKEND_URL}/marketplace/book-rentals`,
          {
            withCredentials: true,
          }
        ),
        axios.get(`${process.env.REACT_APP_BACKEND_URL}/marketplace/resell`, {
          withCredentials: true,
        }),
      ]);

      setOurProducts(
        Array.isArray(ourRes.data) ? ourRes.data : ourRes.data.ourProducts || []
      );
      setBooks(
        Array.isArray(bookRes.data.products) ? bookRes.data.products : []
      );

      setResellProducts(
        Array.isArray(resellRes.data.resellProducts)
          ? resellRes.data.resellProducts
          : []
      );

      setCurrentUser(resellRes.data.currentUser || null); // Optional
      setIsAdmin(resellRes.data.isAdmin || false); // Optional
    } catch (err) {
      console.error("Error fetching data:", err);
      setError("Failed to fetch marketplace data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllProducts();
  }, []);

  // Clear the message after showing it once (optional)
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const ProductCard = ({ product, isRental = true, onDelete }) => {
    const navigate = useNavigate();
    const handleCardClick = (e) => {
      // Prevent navigation if clicking the WhatsApp button
      if (e.target.closest('.contact-seller')) return;
      navigate(`/marketplace/product/${product._id}`);
    };

    return (
      <div
        className="product-card col-lg-3 col-md-4 col-6"
        style={{ cursor: "pointer" }}
        onClick={handleCardClick}
      >
        <div className="product-image">
          <img src={product.images[0]} alt={product.name} />
          <span className="category-badge">{product.category}</span>
        </div>
        <div className="product-info">
          <h3 className="product-title">{product.name}</h3>
          <p className="description">{product.description}</p>
          <div className="price">
            ₹{product.price}
            {isRental && product.rentalPeriod
              ? ` (/${product.rentalPeriod})`
              : ""}
          </div>
          <a
            href={`https://wa.me/${product.phone}?text=${encodeURIComponent(
              `Hi, I am interested in your ${product.name} listed on Campora Marketplace for price ₹${product.price}. Is it still available?`
            )}`}
            className="btn btn-success contact-seller"
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
          >
            <i className="fab fa-whatsapp me-2"></i>Contact Seller
          </a>
          {isAdmin ||
            (currentUser &&
              product.owner &&
              product.owner._id === currentUser._id)}
        </div>
      </div>
    );
  };

  const faqItems = [
    {
      id: "faq1",
      question: "What can I do on the Campora Marketplace?",
      answer: "You can buy, sell, rent, or resell products and services within the MNIT community.Explore our products, book rentals, and resell sections to find what you need orlist your own items!",
    },
    {
      id: "faq2",
      question: "How do I list a product or book for rent?",
      answer: 'Just click on the "List a Product" or "Rent a Book" button in the relevant section,fill out the form, and your listing will appear for others to see and contact you.',
    },
    {
      id: "faq3",
      question: "Is the marketplace safe and exclusive to MNIT?",
      answer: 'Yes! Only MNIT students and staff can access and list on the marketplace. All users are verified, and transactions are encouraged to be done on campus for safety.',
    },
    {
      id: "faq4",
      question: "How do I contact a seller or buyer?",
      answer: 'Each listing has WhatsApp and sometimes Instagram links. Click to connect directly and discuss your needs or offers!',
    },
  ];

  return (
    <div className="marketplace-page">
      <Helmet>
        <title>marketplace-campora</title>
      </Helmet>
      <div className="navbar-spacer"></div>

      {/* Hero Header */}
      <header className="hero bubble-hero text-white d-flex align-items-center">
        <div className="container text-center">
          <h1 className="fw-bold display-5 mb-3">Welcome to Campora Marketplace!</h1>
          <p className="mnit-subtitle mb-2">Your one-stop marketplace for all campus needs</p>
          <p>Discover new products, rent books, and resell your items</p>
        </div>
      </header>

      <main className="container py-3">
        {successMessage && (
          <div className="alert alert-success">{successMessage}</div>
        )}
        {error && <div className="alert alert-danger">{error}</div>}
        {loading ? (
          <p>Loading products...</p>
        ) : (
          <>
            {/* Our Products */}
            <section className="mb-5">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">
                  <i className="fas fa-box text-primary me-2"></i>Our Products
                </h3>
                <div style={{ display: "flex", gap: "5px" }}>

                  <button
                    className="btn btn-outline-primary"
                    onClick={() => navigate("/marketplace/our-products")}
                  >
                    View All <i className="fas fa-arrow-right ms-2"></i>
                  </button>
                </div>
              </div>
              <div className="marketplace-grid">
                {ourProducts.filter((p) => p.isActive).reverse().slice(0, 4).map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </section>

            {/* Book Rentals */}
            <section className="mb-5">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">
                  <i className="fas fa-book text-success me-2"></i>Book Rentals
                </h3>
                <div style={{ display: "flex", gap: "5px" }}>
                  <button
                    className="btn btn-outline-primary"
                    onClick={handleAddBook}
                  >
                    Add Book <i className="fas fa-plus"></i>
                  </button>
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => navigate("/marketplace/book")}
                  >
                    View All <i className="fas fa-arrow-right ms-2"></i>
                  </button>
                </div>
              </div>
              <div className="marketplace-grid">
                {books.filter((p) => p.isActive).slice(0, 4).reverse().map((product) => (
                  <ProductCard key={product._id} product={product} isRental />
                ))}
              </div>
            </section>

            {/* Resell Products */}
            <section className="mb-5">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">
                  <i className="fas fa-exchange-alt text-info me-2"></i>
                  Resell Items
                </h3>
                <div style={{ display: "flex", gap: "5px" }}>
                  <button
                    className="btn btn-outline-primary"
                    onClick={handleAddResellItem}
                  >
                    Add Item{" "}
                    <i className="fas fa-plus ms-2"></i>
                  </button>
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => navigate("/marketplace/resell-item")}
                  >
                    View All <i className="fas fa-arrow-right ms-2"></i>
                  </button>
                </div>
              </div>
              <div className="marketplace-grid">
                {resellProducts.filter((p) => p.isActive).slice(0, 4).reverse().map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </section>
          </>
        )}
      </main>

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
                  <p className="text-muted mb-0">Find what you need from thousands of listings</p>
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
                  <p className="text-muted mb-0">Chat directly with sellers via WhatsApp</p>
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
                  <p className="text-muted mb-0">Meet on campus and complete the transaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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

      <style>{`
        .card:hover {
          transform: translateY(-6px) scale(1.03);
          box-shadow: 0 8px 24px rgba(0,0,0,0.12);
          transition: all 0.2s;
        }
      `}</style>
    </div>
  );
};

export default MarketPlace;