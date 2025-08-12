import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState("");
  const [thumbIndex, setThumbIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BACKEND_URL}/marketplace/product/${id}`)
      .then((res) => {
        setProduct(res.data.product);
        if (res.data.product.images?.length) {
          setSelectedImage(res.data.product.images[0]);
        }
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found.</div>;

  const images = product.images || [];

  const handlePrev = () => {
    if (thumbIndex > 0) setThumbIndex(thumbIndex - 1);
  };

  const handleNext = () => {
    if (thumbIndex < images.length - 4) setThumbIndex(thumbIndex + 1);
  };

  return (
    <div className="container py-5">
      <div className="card shadow-sm border-0 p-4">
        <div className="row g-4 align-items-center">
          {/* Image Section */}
          <div className="col-md-6 text-center">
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

            {/* Thumbnail slider */}
            {images.length > 1 && (
              <div className="d-flex align-items-center justify-content-center gap-2">
                {thumbIndex > 0 && (
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={handlePrev}
                  >
                    ◀
                  </button>
                )}

                <div
                  className="d-flex overflow-hidden"
                  style={{ width: "280px" }}
                >
                  <div
                    className="d-flex"
                    style={{
                      transform: `translateX(-${thumbIndex * 70}px)`,
                      transition: "transform 0.3s ease",
                    }}
                  >
                    {images.map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`${product.name} thumbnail ${index + 1}`}
                        onClick={() => setSelectedImage(img)}
                        style={{
                          width: "65px",
                          height: "65px",
                          objectFit: "cover",
                          marginRight: "5px",
                          borderRadius: "5px",
                          cursor: "pointer",
                          border:
                            selectedImage === img
                              ? "2px solid #28a745"
                              : "2px solid transparent",
                        }}
                      />
                    ))}
                  </div>
                </div>

                {thumbIndex < images.length - 4 && (
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={handleNext}
                  >
                    ▶
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="col-md-6">
            <h2 className="card-title mb-3">{product.name}</h2>
            <p className="card-text text-muted">{product.description}</p>
            <p className="mb-2">
              <strong>Category:</strong> {product.category}
            </p>
            <h4 className="text-success">
              ₹{product.price.toLocaleString("en-IN")}
            </h4>
            <a
              href={`https://wa.me/+91${product.phone}?text=${encodeURIComponent(
                `Hi, I am interested in your ${product.name} listed on Campora Marketplace for ₹${product.price}. Is it still available?`
              )}`}
              className="btn btn-success mt-3"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              <i className="fab fa-whatsapp me-2"></i>Contact Seller
            </a>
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
