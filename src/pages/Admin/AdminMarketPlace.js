import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const MarketPlace = () => {
  const [currentUser, setCurrentUser] = useState(null); // You can set from auth later
  const [isAdmin, setIsAdmin] = useState(false); // You can update this from auth later

  const [ourProducts, setOurProducts] = useState([]);
  const [books, setBooks] = useState([]);
  const [resellProducts, setResellProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleAddProduct = () => {
    navigate("/admin/marketplace/listingitem?type=our-product");
  };

  const handleAddBook = () => {
    navigate("/admin/marketplace/listingitem?type=book");
  };

  const handleAddResellItem = () => {
    navigate("/admin/marketplace/listingitem?type=resell");
  };

  const fetchAllProducts = async () => {
    setLoading(true);
    setError("");

    try {
      const [ourRes, bookRes, resellRes] = await Promise.all([
        axios.get(`${process.env.REACT_APP_BACKEND_URL}/admin/marketplace/our-products`, {
          withCredentials: true,
        }),
        axios.get(`${process.env.REACT_APP_BACKEND_URL}/admin/marketplace/book-rentals`, {
          withCredentials: true,
        }),
        axios.get(`${process.env.REACT_APP_BACKEND_URL}/admin/marketplace/resell`, {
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

  const ProductCard = ({ product, isRental = true, onDelete }) => (
    <div className="product-card">
      <div className="product-image">
        <img src={product.images[0]} alt={product.name} />
        <span className="category-badge">
          {isRental ? "Book" : product.category || "Resell"}
        </span>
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
          href={`https://wa.me/${product.phone}`}
          className="btn btn-outline-success contact-seller"
          target="_blank"
          rel="noopener noreferrer"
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

  return (
    <div className="marketplace-page">
      <div className="navbar-spacer"></div>

      <main className="container py-5">
        {error && <div className="alert alert-danger">{error}</div>}
        {loading ? (
          <p>Loading products...</p>
        ) : (
          <>
            {/* Our Products */}
            <section className="mb-5">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="h3 mb-0">
                  <i className="fas fa-box text-primary me-2"></i>Our Products
                </h2>
                <div style={{ display: "flex", gap: "5px" }}>
                  <button
                    className="btn btn-outline-primary"
                    onClick={handleAddProduct}
                  >
                    Add New Product <i className="fas fa-arrow-right ms-2"></i>
                  </button>
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => navigate("/admin/marketplace/our-products")}
                  >
                    View All <i className="fas fa-arrow-right ms-2"></i>
                  </button>
                </div>
              </div>
              <div className="marketplace-grid">
                {ourProducts.slice(0, 4).map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </section>

            {/* Book Rentals */}
            <section className="mb-5">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="h3 mb-0">
                  <i className="fas fa-book text-success me-2"></i>Book Rentals
                </h2>
                <div style={{ display: "flex", gap: "5px" }}>
                  <button
                    className="btn btn-outline-primary"
                    onClick={handleAddBook}
                  >
                    Add New Book <i className="fas fa-arrow-right ms-2"></i>
                  </button>
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => navigate("/admin/marketplace/book")}
                  >
                    View All <i className="fas fa-arrow-right ms-2"></i>
                  </button>
                </div>
              </div>
              <div className="marketplace-grid">
                {books.slice(0, 4).map((product) => (
                  <ProductCard key={product._id} product={product} isRental />
                ))}
              </div>
            </section>

            {/* Resell Products */}
            <section className="mb-5">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="h3 mb-0">
                  <i className="fas fa-exchange-alt text-info me-2"></i>
                  Resell Items
                </h2>
                <div style={{ display: "flex", gap: "5px" }}>
                  <button
                    className="btn btn-outline-primary"
                    onClick={handleAddResellItem}
                  >
                    Add New Resell Item{" "}
                    <i className="fas fa-arrow-right ms-2"></i>
                  </button>
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => navigate("/admin/marketplace/resell")}
                  >
                    View All <i className="fas fa-arrow-right ms-2"></i>
                  </button>
                </div>
              </div>
              <div className="marketplace-grid">
                {resellProducts.slice(0, 4).map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </section>
          </>
        )}
      </main>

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
