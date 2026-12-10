import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import moment from "moment";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BACKEND_URL}/marketplace/product/${id}`)
      .then((res) => {
        const p = res.data.product;
        setProduct(p);
        if (p.images && p.images.length > 0) {
          setSelectedImage(p.images[0]);
        }
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-5">Loading...</div>;
  if (!product) return <div className="text-center py-5">Product not found.</div>;

  const rawPhone = String(product.owner?.phone || product.phone || "").replace(/\D/g, "");
  const waNumber = rawPhone.length === 10 ? `91${rawPhone}` : rawPhone;

  return (
    <div className="container py-4">
      <div className="shop-hero mb-3">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <button className="btn btn-light btn-sm mb-2" onClick={() => navigate(-1)}>
              <i className="fas fa-arrow-left me-1"></i> Back
            </button>
            <h2 className="mb-1">{product.name}</h2>
            <div className="opacity-75 text-capitalize">{product.category}</div>
          </div>
          <div className="text-end">
            <div className="display-6 fw-bold">₹{product.price.toLocaleString("en-IN")}</div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Left: Image & Thumbnails */}
        <div className="col-md-7">
          <div className="card border-0 shadow text-center">
            <img
              src={selectedImage || (product.images?.[0] || "https://via.placeholder.com/700x500")}
              alt={product.name}
              className="img-fluid rounded mb-2"
              style={{ maxHeight: "520px", objectFit: "cover", width: "100%", cursor: "zoom-in" }}
              onClick={() => setIsFullscreen(true)}
            />
            <div className="d-flex justify-content-center gap-2 p-2 pb-3">
              {product.images?.slice(0, 6).map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  className="rounded"
                  style={{
                    width: "70px",
                    height: "70px",
                    objectFit: "cover",
                    border: selectedImage === img ? "2px solid #0d6efd" : "2px solid transparent",
                    cursor: "pointer",
                  }}
                  onClick={() => setSelectedImage(img)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Summary Card */}
        <div className="col-md-5">
          <div className="card border-0 shadow p-3">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="badge bg-primary text-uppercase">{product.category}</span>
              {product.condition && <span className="badge bg-success text-uppercase">{product.condition}</span>}
              {product.rentalPeriod && <span className="badge bg-info text-uppercase">{product.rentalPeriod}</span>}
            </div>
            <div className="h4 mb-3">₹{product.price.toLocaleString("en-IN")}</div>
            <p className="text-muted" style={{ fontSize: "0.95rem" }}>
              {product.description || "No description available."}
            </p>
            <div className="d-grid gap-2 mt-3">
              {waNumber && (
                <a href={`https://wa.me/${waNumber}`} className="btn btn-success" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-whatsapp me-2"></i>Chat on WhatsApp
                </a>
              )}
              {(product.owner?.phone || product.phone) && (
                <a href={`tel:${product.owner?.phone || product.phone}`} className="btn btn-outline-secondary">
                  <i className="fa-solid fa-phone me-2"></i>Call Seller
                </a>
              )}
              {product.owner?.email && (
                <a href={`mailto:${product.owner.email}`} className="btn btn-outline-primary">
                  <i className="fa-solid fa-envelope me-2"></i>Email Seller
                </a>
              )}
            </div>
            <hr />
            <div className="small text-muted">
              <div className="mb-1"><strong>Listed:</strong> {moment(product.createdAt).format("D MMM YYYY")}</div>
              {product.owner?.name && <div className="mb-1"><strong>Seller:</strong> {product.owner?.name}</div>}
              {product.owner?.email && <div className="mb-1"><strong>Email:</strong> {product.owner?.email}</div>}
              {/* {product.owner?.phone && <div className="mb-1"><strong>Phone:</strong> {product.owner?.phone}</div>} */}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Image Modal */}
      {isFullscreen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-90 d-flex align-items-center justify-content-center"
          style={{ zIndex: 1050 }}
          onClick={() => setIsFullscreen(false)}
        >
          <img
            src={selectedImage}
            alt="Fullscreen"
            style={{
              maxHeight: "90%",
              maxWidth: "90%",
              objectFit: "contain",
            }}
          />
        </div>
      )}

      <link rel="stylesheet" href="/css/shop.css" />
    </div>
  );
};

export default ProductDetail;
