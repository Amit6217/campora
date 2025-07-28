import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BACKEND_URL}/marketplace/product/${id}`)
      .then((res) => setProduct(res.data.product))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found.</div>;

  return (
    <div className="container py-5">
      <div className="card shadow-sm border-0">
        <div className="row g-4 align-items-center p-4">
          <div className="col-md-5 text-center">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="img-fluid rounded"
              style={{ maxHeight: '300px', objectFit: 'cover' }}
            />
          </div>
          <div className="col-md-7">
            <h2 className="card-title mb-3">{product.name}</h2>
            <p className="card-text text-muted">{product.description}</p>
            <p className="mb-2">
              <strong>Category:</strong> {product.category}
            </p>
            <h4 className="text-success">
              ₹{product.price.toLocaleString('en-IN')}
            </h4>
            <a
              href={`https://wa.me/+91${product.phone}?text=${encodeURIComponent(
                `Hi, I am interested in your ${product.name} listed on Campora Marketplace for price ₹${product.price}. Is it still available?`
              )}`}
              className="btn btn-success contact-seller"
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
            >
              <i className="fab fa-whatsapp me-2"></i>Contact Seller
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;