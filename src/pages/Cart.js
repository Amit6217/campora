import React, { useState } from "react";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, updateQuantity, removeItem, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [customerName, setCustomerName] = useState("");
  const [hostel, setHostel] = useState("");
  const [room, setRoom] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const canCheckout = user && cart.length > 0 && customerName && hostel && room;

  const checkout = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/shop/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          items: cart.map((c) => ({ productId: c.productId, quantity: c.quantity })),
          customerName,
          hostel,
          room,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Checkout failed");
      clearCart();
      window.location.href = data.whatsappLink;
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <button className="btn btn-sm btn-outline-primary" onClick={() => navigate(-1)}>
        <i className="fas fa-arrow-left me-1"></i> Back to Shop
      </button>
      <h3 className="mb-3">Shopping Cart</h3>
      {cart.length === 0 ? (
        <div>Your cart is empty.</div>
      ) : (
        <div className="row">
          <div className="col-md-8">
            {cart.map((item) => (
              <div key={item.productId} className="card mb-3">
                <div className="card-body d-flex align-items-center gap-3 flex-wrap">
                  <img
                    src={item.image}
                    alt={item.name}
                    // className="d-none d-md-block" // 👈 hides on <768px, shows on md+
                    style={{
                      width: 80,
                      height: 80,
                      objectFit: "cover",
                      borderRadius: 6,
                    }}
                  />

                  <div className="flex-grow-1">
                    <div className="fw-semibold">{item.name}</div>
                    <div className="text-muted">₹{item.price}</div>
                  </div>

                  <div className="d-flex align-items-center gap-2">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    >
                      -
                    </button>
                    <input
                      value={item.quantity}
                      onChange={(e) =>
                        updateQuantity(item.productId, Number(e.target.value) || 1)
                      }
                      className="form-control form-control-sm text-center"
                      style={{ width: 60 }}
                    />
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removeItem(item.productId)}
                  >
                    Remove
                  </button>
                </div>

              </div>
            ))}
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5>Summary</h5>
                <div className="d-flex justify-content-between">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
                <hr />
                {!user && (
                  <div className="alert alert-info">Please login to checkout.</div>
                )}
                <div className="mb-2">
                  <label className="form-label">Name</label>
                  <input className="form-control" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
                </div>
                <div className="mb-2">
                  <label className="form-label">Hostel</label>
                  <input className="form-control" value={hostel} onChange={(e) => setHostel(e.target.value)} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Room</label>
                  <input className="form-control" value={room} onChange={(e) => setRoom(e.target.value)} />
                </div>
                {error && <div className="alert alert-danger">{error}</div>}
                <button className="btn btn-primary w-100" disabled={!canCheckout || loading} onClick={checkout}>
                  {loading ? "Processing..." : "Checkout (WhatsApp)"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;


