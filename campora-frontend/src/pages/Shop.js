import React, { useEffect, useMemo, useState, useCallback } from "react";
import axios from "axios";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";

const categories = [
  { key: "", label: "All" },
  { key: "snack item", label: "Snack Item" },
  { key: "cosmetic item", label: "Cosmetic Item" },
  { key: "electric item", label: "Electric Item" },
  { key: "stationery item", label: "Stationery Item" },
  { key: "dairy item", label: "Dairy Item" },
  { key: "grocery item", label: "Grocery Item" },
  { key: "bath room item", label: "Bathroom Item" },
  { key: "bedding item", label: "Bedding Item" },
  { key: "female hygiene item", label: "Female Hygiene Item" },
  { key: "household item", label: "Household Item" },
];

const Shop = () => {
  const { cart, addItem } = useCart();
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState(""); // 🔹 Search term state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_BACKEND_URL}/shop/products`,
        {
          params: activeCategory ? { category: activeCategory } : {},
          withCredentials: true,
        }
      );
      setProducts(res.data.products || []);
    } catch (e) {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  }, [activeCategory]);

  useEffect(() => {
    load();
  }, [load]);

  // 🔹 Apply search filtering
  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  // 🔹 Group by category (after filtering)
  const grouped = useMemo(() => {
    if (activeCategory) return { [activeCategory]: filteredProducts };
    return filteredProducts.reduce((acc, p) => {
      acc[p.category] = acc[p.category] || [];
      acc[p.category].push(p);
      return acc;
    }, {});
  }, [filteredProducts, activeCategory]);

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="shop-hero mb-3">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <h2 className="mb-1">Campus Shop</h2>
            <div className="opacity-75">
              Premium supplies and snacks for MNIT
            </div>
          </div>
          <div className="w-100 w-md-auto" style={{ maxWidth: 420 }}>
            <input
              className="form-control shop-search"
              placeholder="Search products..."
              value={searchTerm} // 🔹 Controlled input
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="alert d-flex flex-column align-items-center text-center py-4 shadow-sm"
        style={{ background: "linear-gradient(90deg, #1e3a8a, #facc15)" }}>
        <i className="fas fa-shopping-bag mb-2 fs-2 text-white"></i>
        <div className="fw-bold fs-4 fs-md-3 fs-lg-2 text-white">
          Order from Uphaar — delivered to your hostel
        </div>
        <div className="fs-6 fs-md-5 text-light">
          Free delivery on orders above ₹100
        </div>
      </div>


      {/* Category Dropdown & Cart */}
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
        <div>
          <select
            className="form-select"
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        {/* Cart Button */}
        <div style={{ position: "fixed", bottom: "10px", left: "10px", zIndex: 900 }}>
          <button
            className="btn btn-secondary position-relative shadow-lg rounded-pill px-3 py-2"
            onClick={() => navigate("/cart")}
          >
            <i className="fas fa-shopping-cart me-2"></i>
            <span className="badge bg-danger position-absolute top-0 start-100 translate-middle rounded-pill">
              {cart.reduce((sum, it) => sum + it.quantity, 0)}
            </span>
          </button>
        </div>
      </div>

      {/* Products */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary"></div>
        </div>
      )}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && (
        Object.keys(grouped).length === 0 ? (
          <div>No products found.</div>
        ) : (
          Object.entries(grouped).map(([cat, items]) => (
            <section key={cat} className="mb-4">
              <h4 className="mb-3 text-capitalize">{cat || "All"}</h4>
              <div className="row g-3">
                {items.map((p) => (
                  <div key={p._id} className="col-6 col-md-4 col-lg-3">
                    <div className="card h-100 product-card position-relative">
                      <img
                        src={p.image}
                        className="product-image"
                        alt={p.name}
                      />
                      <div className="card-body d-flex flex-column">
                        <h6 className="card-title mb-1">{p.name}</h6>
                        <div className="price-text mb-2">₹{p.price}</div>
                        <button
                          className="btn btn-sm btn-primary mt-auto"
                          onClick={() => addItem(p, 1)}
                        >
                          <i className="fas fa-cart-plus me-1"></i>
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))
        )
      )}

      <link rel="stylesheet" href="/css/shop.css" />
    </div>
  );
};

export default Shop;
