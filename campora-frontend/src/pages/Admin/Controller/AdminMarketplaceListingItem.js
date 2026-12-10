import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const AdminMarketplaceListingItem = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const type = queryParams.get("type") || "resell";
  // console.log("TYPE PARAM RECEIVED =>", type);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    condition: "",
    images: null,
    phone: "",
    author: "",
    rentalPeriod: "",
    isActive: true, // Default to active
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [validated, setValidated] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type: inputType, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: inputType === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    if (!form.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const data = new FormData();

      // Common fields for all types
      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("price", formData.price);
      data.append("phone", formData.phone);
      data.append("category", formData.category);
      data.append("isActive", formData.isActive);

      if (formData.images && formData.images.length > 0) {
        formData.images.forEach((img) => {
          data.append("images", img);
        });
      }

      // Type-specific fields
      if (type === "resell") {
        data.append("condition", formData.condition);
      } else if (type === "book") {
        data.append("author", formData.author);
        data.append("rentalPeriod", formData.rentalPeriod);
      }

      // Set API base URL here (change if your backend port/URL is different)
      const API_BASE_URL = `${process.env.REACT_APP_BACKEND_URL}/admin/marketplace`;

      // Determine API endpoint based on type
      let apiUrl = "";
      if (type === "resell") {
        apiUrl = `${API_BASE_URL}/resell`;
      } else if (type === "book") {
        apiUrl = `${API_BASE_URL}/book-rentals`;
      } else if (type === "our-product") {
        apiUrl = `${API_BASE_URL}/our-products`;
      } else {
        throw new Error("Invalid listing type");
      }

      const response = await fetch(apiUrl, {
        method: "POST",
        body: data,
        credentials: "include",
      });

      if (!response.ok) {
        // Try parse error message from backend JSON
        let errMsg = "Failed to create item";
        try {
          const errData = await response.json();
          if (errData.error) errMsg = errData.error;
          else if (errData.message) errMsg = errData.message;
        } catch { }
        throw new Error(errMsg);
      }

      //const result = await response.json();
      // console.log("Success:", result);

      setSuccessMessage("Item listed successfully!");
      setFormData({
        name: "",
        description: "",
        category: "",
        price: "",
        condition: "",
        images: null,
        phone: "",
        author: "",
        rentalPeriod: "",
        isActive: true, // Reset to default
      });
      setValidated(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderFormFields = () => {
    switch (type) {
      case "resell":
        return (
          <>
            <h2 className="mb-4 text-center fw-bold">List a Resell Item</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            {successMessage && (
              <div className="alert alert-success">{successMessage}</div>
            )}

            <div className="mb-3">
              <label className="form-label">Product Name</label>
              <input
                type="text"
                className={`form-control ${validated && !formData.name ? "is-invalid" : ""
                  }`}
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">Please enter product name</div>
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Category</label>
              <select
                className={`form-select ${validated && !formData.category ? "is-invalid" : ""
                  }`}
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Electronics">Electronics</option>
                <option value="Stationery">Stationery</option>
                <option value="Sports">Sports</option>
                <option value="Clothings">Clothings</option>
                <option value="Cosmetics">Cosmetics</option>
                <option value="Others">Others</option>
              </select>
              <div className="invalid-feedback">Please select category</div>
            </div>
            <div className="mb-3">
              <label className="form-label">Price (₹)</label>
              <input
                type="number"
                className={`form-control ${validated && !formData.price ? "is-invalid" : ""
                  }`}
                name="price"
                min="0"
                value={formData.price}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">Please enter price</div>
            </div>
            <div className="mb-3">
              <label className="form-label">Condition</label>
              <select
                className={`form-select ${validated && !formData.condition ? "is-invalid" : ""
                  }`}
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                required
              >
                <option value="">Select Condition</option>
                <option value="New">New</option>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Poor">Poor</option>
              </select>
              <div className="invalid-feedback">Please select condition</div>
            </div>
            <div className="mb-3">
              <label className="form-label">Product Images (up to 4)</label>
              <input
                type="file"
                className={`form-control ${validated && (!formData.images || formData.images.length === 0) ? "is-invalid" : ""}`}
                name="images"
                accept="image/*"
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files).slice(0, 4); // limit to 4 images
                  setFormData((prev) => ({
                    ...prev,
                    images: files,
                  }));
                }}
                required
              />
              <div className="invalid-feedback">Please upload at least 1 image (max 4 allowed)</div>

              {/* Preview selected images */}
              {formData.images && formData.images.length > 0 && (
                <div className="d-flex gap-2 mt-2 flex-wrap">
                  {formData.images.map((file, idx) => (
                    <img
                      key={idx}
                      src={URL.createObjectURL(file)}
                      alt={`preview-${idx}`}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                        borderRadius: "5px",
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Contact Number</label>
              <input
                type="tel"
                className={`form-control ${validated &&
                    (!formData.phone || !/^\d{10}$/.test(formData.phone))
                    ? "is-invalid"
                    : ""
                  }`}
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                required
              />
              <div className="invalid-feedback">
                Please enter a valid 10-digit phone number
              </div>
            </div>
          </>
        );

      case "book":
        return (
          <>
            <h2 className="mb-4 text-center fw-bold">List a Book for Rent</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            {successMessage && (
              <div className="alert alert-success">{successMessage}</div>
            )}

            <div className="mb-3">
              <label className="form-label">Book Name</label>
              <input
                type="text"
                className={`form-control ${validated && !formData.name ? "is-invalid" : ""
                  }`}
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">Please enter book name</div>
            </div>
            <div className="mb-3">
              <label className="form-label">Author</label>
              <input
                type="text"
                className="form-control"
                name="author"
                value={formData.author}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Category</label>
              <select
                className={`form-select ${validated && !formData.category ? "is-invalid" : ""
                  }`}
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Academics">Academics</option>
                <option value="Fiction">Fiction</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Others">Others</option>
              </select>
              <div className="invalid-feedback">Please select category</div>
            </div>
            <div className="mb-3">
              <label className="form-label">Rental Price (₹)</label>
              <input
                type="number"
                className={`form-control ${validated && !formData.price ? "is-invalid" : ""
                  }`}
                name="price"
                min="0"
                value={formData.price}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">Please enter rental price</div>
            </div>
            <div className="mb-3">
              <label className="form-label">Rental Period</label>
              <select
                className={`form-select ${validated && !formData.rentalPeriod ? "is-invalid" : ""
                  }`}
                name="rentalPeriod"
                value={formData.rentalPeriod}
                onChange={handleChange}
                required
              >
                <option value="">Select Period</option>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
                <option value="Semester">Semester</option>
                <option value="Yearly">Yearly</option>
              </select>
              <div className="invalid-feedback">
                Please select rental period
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Product Images (up to 4)</label>
              <input
                type="file"
                className={`form-control ${validated && (!formData.images || formData.images.length === 0) ? "is-invalid" : ""}`}
                name="images"
                accept="image/*"
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files).slice(0, 4); // limit to 4 images
                  setFormData((prev) => ({
                    ...prev,
                    images: files,
                  }));
                }}
                required
              />
              <div className="invalid-feedback">Please upload at least 1 image (max 4 allowed)</div>

              {/* Preview selected images */}
              {formData.images && formData.images.length > 0 && (
                <div className="d-flex gap-2 mt-2 flex-wrap">
                  {formData.images.map((file, idx) => (
                    <img
                      key={idx}
                      src={URL.createObjectURL(file)}
                      alt={`preview-${idx}`}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                        borderRadius: "5px",
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Contact Number</label>
              <input
                type="tel"
                className={`form-control ${validated &&
                    (!formData.phone || !/^\d{10}$/.test(formData.phone))
                    ? "is-invalid"
                    : ""
                  }`}
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                required
              />
              <div className="invalid-feedback">
                Please enter a valid 10-digit phone number
              </div>
            </div>
          </>
        );

      case "our-product":
        return (
          <>
            <h2 className="mb-4 text-center fw-bold">
              List Our Product (Admin Only)
            </h2>
            {error && <div className="alert alert-danger">{error}</div>}
            {successMessage && (
              <div className="alert alert-success">{successMessage}</div>
            )}

            <div className="mb-3">
              <label className="form-label">Product Name</label>
              <input
                type="text"
                className={`form-control ${validated && !formData.name ? "is-invalid" : ""
                  }`}
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">Please enter product name</div>
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">Please enter description</div>
            </div>
            <div className="mb-3">
              <label className="form-label">Category</label>
              <select
                className={`form-select ${validated && !formData.category ? "is-invalid" : ""
                  }`}
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="T-Shirts">T-Shirts</option>
                <option value="Hoodies">Hoodies</option>
                <option value="Others">Others</option>
              </select>
              <div className="invalid-feedback">Please select category</div>
            </div>
            <div className="mb-3">
              <label className="form-label">Product Images (up to 4)</label>
              <input
                type="file"
                className={`form-control ${validated && (!formData.images || formData.images.length === 0) ? "is-invalid" : ""}`}
                name="images"
                accept="image/*"
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files).slice(0, 4); // limit to 4 images
                  setFormData((prev) => ({
                    ...prev,
                    images: files,
                  }));
                }}
                required
              />
              <div className="invalid-feedback">Please upload at least 1 image (max 4 allowed)</div>

              {/* Preview selected images */}
              {formData.images && formData.images.length > 0 && (
                <div className="d-flex gap-2 mt-2 flex-wrap">
                  {formData.images.map((file, idx) => (
                    <img
                      key={idx}
                      src={URL.createObjectURL(file)}
                      alt={`preview-${idx}`}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                        borderRadius: "5px",
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Price (₹)</label>
              <input
                type="number"
                className={`form-control ${validated && !formData.price ? "is-invalid" : ""
                  }`}
                name="price"
                min="0"
                value={formData.price}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">Please enter price</div>
            </div>
            <div className="mb-3">
              <label className="form-label">Contact Number</label>
              <input
                type="tel"
                className={`form-control ${validated &&
                    (!formData.phone || !/^\d{10}$/.test(formData.phone))
                    ? "is-invalid"
                    : ""
                  }`}
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                required
              />
              <div className="invalid-feedback">
                Please enter a valid 10-digit phone number
              </div>
            </div>
          </>
        );
      default:
        return <p>Invalid type</p>;
    }
  };

  return (
    <div
      className="container py-5"
      style={{ minHeight: "80vh", background: "#f8f9fa" }}
    >
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <form
                className="needs-validation"
                noValidate
                onSubmit={handleSubmit}
                encType="multipart/form-data"
              >
                {renderFormFields()}
                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2 fs-5 mt-3"
                  disabled={loading}
                >
                  {loading
                    ? "Submitting..."
                    : type === "book"
                      ? "List Book"
                      : "List Item"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminMarketplaceListingItem;
