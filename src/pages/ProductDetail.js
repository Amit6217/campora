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

  return (
    <div className="container py-4">
      {/* Back Button */}
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="row g-4">
        {/* Left: Image & Contact Buttons */}
        <div className="col-md-6">
          <div className="card p-3 shadow-sm text-center">
            {/* Main Image */}
            <img
              src={selectedImage || "https://via.placeholder.com/500"}
              alt={product.name}
              className="img-fluid rounded mb-3"
              style={{
                maxHeight: "450px",
                objectFit: "cover",
                width: "100%",
                cursor: "zoom-in",
              }}
              onClick={() => setIsFullscreen(true)}
            />

            {/* Thumbnails */}
            <div className="d-flex justify-content-center gap-2 mb-3">
              {product.images?.slice(0, 4).map((img, idx) => (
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
          <div className="mt-3">
            {/* Contact Buttons */}
            <div className="d-flex justify-content-around">
              <a href={`mailto:${product.owner?.email}`} className="btn btn-primary">
                <i class="fa-solid fa-envelope"></i> Email
              </a>
              <a href={`tel:${product.owner?.phone || product.phone}`} className="btn btn-outline-secondary">
                <i class="fa-solid fa-phone"></i> Call
              </a>
              <a
                href={`https://wa.me/+91${product.owner?.phone || product.phone}`}
                className="btn btn-success"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-whatsapp"></i> WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="col-md-6">
          <h3>{product.name}</h3>
          <h4 className="text-primary mb-3">₹{product.price.toLocaleString("en-IN")}</h4>

          <h6 className="fw-bold">Description</h6>
          <p className="text-muted" style={{ fontSize: "0.95rem" }}>
            {product.description || "No description available."}
          </p>

          {/* Item Details */}
          <div className="card p-3 mb-3">
            <h6 className="fw-bold">Item Details</h6>
            <p className="mb-1">
              <strong>Condition:</strong>{" "}
              <span className="text-success">good</span>
            </p>
            <p className="mb-1">
              <strong>Category:</strong> {product.category}
            </p>
            <p className="mb-0">
              <strong>Listed Date:</strong>{" "}
              {moment(product.createdAt).format("D MMM YYYY")}
            </p>
          </div>

          {/* Seller Info */}
          <div className="card p-3">
            <h6 className="fw-bold">Seller Information</h6>
            <p className="mb-1">
              <strong>Name:</strong> {product.owner?.name || "N/A"}
            </p>
            <p className="mb-1">
              <strong>Email:</strong> {product.owner?.email}
            </p>
            {product.owner?.phone && (
              <p className="mb-0">
                <strong>Phone:</strong> {product.owner?.phone}
              </p>
            )}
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
    </div>
  );
};

export default ProductDetail;
