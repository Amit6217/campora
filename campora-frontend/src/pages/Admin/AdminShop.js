import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";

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

const AdminShop = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "stationery item",
    price: "",
    image: null,
  });
  const [editingId, setEditingId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState(""); // 🔹 Search state
  const [orders, setOrders] = useState([]);
  const [viewMode, setViewMode] = useState("products");

  const load = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_BACKEND_URL}/shop/admin/products`,
        { withCredentials: true }
      );
      setProducts(res.data.products || []);
    } catch {
      setProducts([]);
    }
  };

  const loadOrders = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_BACKEND_URL}/shop/admin/orders`,
        { withCredentials: true }
      );
      setOrders(res.data.orders || []);
    } catch {
      setOrders([]);
    }
  };

  useEffect(() => {
    load();
    loadOrders();
  }, []);

  const toggleActive = async (p) => {
    try {
      await axios.put(
        `${process.env.REACT_APP_BACKEND_URL}/shop/admin/products/${p._id}`,
        { isActive: !p.isActive },
        { withCredentials: true }
      );
      await load();
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to update product status");
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      await axios.patch(
        `${process.env.REACT_APP_BACKEND_URL}/shop/admin/orders/${orderId}/status`,
        { status },
        { withCredentials: true }
      );
      await loadOrders();
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to update order status");
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = new FormData();
      data.append("name", form.name);
      data.append("description", form.description);
      data.append("category", form.category);
      data.append("price", form.price);
      if (form.image) data.append("image", form.image);

      if (editingId) {
        const res = await axios.put(
          `${process.env.REACT_APP_BACKEND_URL}/shop/admin/products/${editingId}`,
          data,
          { withCredentials: true }
        );
        if (!res?.data?.success) throw new Error("Update failed");
      } else {
        if (!form.image) throw new Error("Image is required");
        const res = await axios.post(
          `${process.env.REACT_APP_BACKEND_URL}/shop/admin/products`,
          data,
          { withCredentials: true }
        );
        if (!res?.data?.success) throw new Error("Create failed");
      }
      setForm({
        name: "",
        description: "",
        category: "stationery item",
        price: "",
        image: null,
      });
      setEditingId(null);
      setIsModalOpen(false);
      await load();
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || "Save failed");
    } finally {
      setLoading(false);
    }
  };

  const onEdit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      description: p.description || "",
      category: p.category,
      price: p.price,
      image: null,
    });
    setIsModalOpen(true);
  };

  const onDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await fetch(
      `${process.env.REACT_APP_BACKEND_URL}/shop/admin/products/${id}`,
      {
        method: "DELETE",
        credentials: "include",
      }
    );
    await load();
  };

  // 🔹 Filter by category + search
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory ? p.category === activeCategory : true;
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.description || "").toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchTerm]);

  return (
    <div className="container py-4">
      <div className="shop-hero mb-3">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <h2 className="mb-1">Shop Owner Dashboard</h2>
            <div className="opacity-75">Add, edit, and manage your products &amp; orders</div>
          </div>
          <div className="d-flex gap-2">
            <button
              className={`btn ${viewMode === "products" ? "btn-light" : "btn-outline-light"}`}
              onClick={() => setViewMode("products")}
            >
              Products ({products.length})
            </button>
            <button
              className={`btn ${viewMode === "orders" ? "btn-light" : "btn-outline-light"}`}
              onClick={() => setViewMode("orders")}
            >
              Orders ({orders.length})
            </button>
            <button
              className="btn btn-primary"
              onClick={() => (window.location.href = "/shop")}
            >
              View Shop
            </button>
          </div>
        </div>
      </div>

      {viewMode === "orders" ? (
        <div className="card p-3 shadow-sm">
          <h5 className="mb-3">Recent Orders</h5>
          {orders.length === 0 ? (
            <p className="text-muted mb-0">No orders placed yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-sm align-middle">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Hostel / Room</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((ord) => (
                    <tr key={ord._id}>
                      <td>
                        <div>{ord.customerName}</div>
                        <small className="text-muted">{ord.user?.email}</small>
                      </td>
                      <td>{ord.hostel} — {ord.room}</td>
                      <td>
                        {ord.items?.map((it, idx) => (
                          <div key={idx}>{it.name} x{it.quantity}</div>
                        ))}
                      </td>
                      <td>₹{ord.totalAmount}</td>
                      <td>
                        <select
                          className="form-select form-select-sm"
                          value={ord.status}
                          onChange={(e) => updateOrderStatus(ord._id, e.target.value)}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <>

      {/* Category Dropdown + Search + Add Button */}
      <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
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

        <div style={{ flex: "1 1 250px" }}>
          <input
            className="form-control"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button
          className="btn btn-danger"
          onClick={() => {
            setEditingId(null);
            setForm({
              name: "",
              description: "",
              category: "stationery item",
              price: "",
              image: null,
            });
            setError("");
            setIsModalOpen(true);
          }}
        >
          Add Product
        </button>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{ background: "rgba(0,0,0,0.5)", zIndex: 1050 }}
        >
          <div className="d-flex align-items-center justify-content-center w-100 h-100">
            <div className="card p-3" style={{ width: "min(680px, 92vw)" }}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="mb-0">
                  {editingId ? "Edit Product" : "Add Product"}
                </h5>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => {
                    setIsModalOpen(false);
                    setEditingId(null);
                  }}
                >
                  &times;
                </button>
              </div>
              {error && (
                <div className="alert alert-danger py-2 mb-2">{error}</div>
              )}
              <form onSubmit={onSubmit} encType="multipart/form-data">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input
                      className="form-control"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Category</label>
                    <select
                      className="form-select"
                      value={form.category}
                      onChange={(e) =>
                        setForm({ ...form, category: e.target.value })
                      }
                    >
                      {categories
                        .filter((c) => c.key !== "")
                        .map((c) => (
                          <option key={c.key} value={c.key}>
                            {c.label}
                          </option>
                        ))}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Price (₹)</label>
                    <input
                      type="number"
                      min="0"
                      className="form-control"
                      value={form.price}
                      onChange={(e) =>
                        setForm({ ...form, price: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">
                      Image{" "}
                      {editingId ? (
                        <span className="text-muted">(optional)</span>
                      ) : (
                        <span className="text-danger">*</span>
                      )}
                    </label>
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      onChange={(e) =>
                        setForm({
                          ...form,
                          image: e.target.files?.[0] || null,
                        })
                      }
                      required={!editingId}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      rows={3}
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="mt-3 d-flex gap-2">
                  <button className="btn btn-primary" disabled={loading}>
                    {editingId ? "Update" : "Add"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setIsModalOpen(false);
                      setEditingId(null);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Products Grid */}
      <div className="row g-3">
        {filteredProducts.length === 0 ? (
          <div className="col-12 text-center text-muted py-5">
            <h5>No products found.</h5>
            <p>Add your first product using the "Add Product" button.</p>
          </div>
        ) : (
          filteredProducts.map((p) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex"
              key={p._id}
            >
              <div className="card h-100 admin-card position-relative flex-fill">
                <span
                  className={`badge stock-badge ${
                    p.isActive ? "bg-success" : "bg-secondary"
                  }`}
                  style={{ left: 12, top: 12 }}
                >
                  {p.isActive ? "Active" : "Inactive"}
                </span>
                <img src={p.image} className="product-image" alt={p.name} />
                <div className="card-body d-flex flex-column">
                  <div className="fw-semibold text-truncate" title={p.name}>
                    {p.name}
                  </div>
                  <div className="text-muted small mb-2">₹{p.price}</div>
                  <div className="mt-auto d-flex gap-2 flex-wrap">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => onEdit(p)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => toggleActive(p)}
                    >
                      {p.isActive ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDelete(p._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
        </>
      )}
      <link rel="stylesheet" href="/css/shop.css" />
    </div>
  );
};

export default AdminShop;
