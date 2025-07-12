import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const AdminAddNewFreelancerCard = () => {
  const [formData, setFormData] = useState({
    name: "",
    tagline: "",
    experience: "",
    phone: "",
    instagram: "",
    avatar: null,
    category: "",
  });

  const [validated, setValidated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const categories = [
    { label: "Design & Creative", value: "design" },
    { label: "Development & Tech", value: "development" },
    { label: "Writing & Content", value: "writing" },
    { label: "Tutoring & Teaching", value: "tutoring" },
    { label: "Marketing & Business", value: "marketing" },
    { label: "Photography & Video", value: "photography" },
  ];

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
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
    setLoading(true);
    setError("");
    setSuccessMessage("");

    try {
      const data = new FormData();
      for (const key in formData) {
        if (formData[key]) {
          data.append(key, formData[key]);
        }
      }

      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/admin/freelancer`,
        data,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Freelancer added:", response.data);
      setSuccessMessage("Freelancer listed successfully!");

      setFormData({
        name: "",
        tagline: "",
        experience: "",
        phone: "",
        instagram: "",
        avatar: null,
        category: "",
      });
      setValidated(false);
    } catch (err) {
      const msg =
        err.response?.data?.message || err.message || "Failed to add freelancer";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5" style={{ minHeight: "80vh" }}>
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow border-0 rounded-4">
            <div className="card-body p-4">
              <h2 className="mb-4 text-center fw-bold">Add New Freelancer</h2>

              {error && <div className="alert alert-danger">{error}</div>}
              {successMessage && (
                <div className="alert alert-success">{successMessage}</div>
              )}

              <form
                className="needs-validation"
                noValidate
                onSubmit={handleSubmit}
                encType="multipart/form-data"
              >
                {/* Category Dropdown */}
                <div className="mb-3">
                  <label className="form-label">Category</label>
                  <select
                    name="category"
                    className={`form-select ${
                      validated && !formData.category ? "is-invalid" : ""
                    }`}
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                  <div className="invalid-feedback">Please select category</div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className={`form-control ${
                      validated && !formData.name ? "is-invalid" : ""
                    }`}
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <div className="invalid-feedback">Please enter name</div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Tagline</label>
                  <input
                    type="text"
                    name="tagline"
                    className="form-control"
                    value={formData.tagline}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Experience</label>
                  <input
                    type="text"
                    name="experience"
                    className="form-control"
                    value={formData.experience}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    className={`form-control ${
                      validated &&
                      (!formData.phone || !/^\d{10}$/.test(formData.phone))
                        ? "is-invalid"
                        : ""
                    }`}
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    required
                  />
                  <div className="invalid-feedback">
                    Please enter a valid 10-digit phone number
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Instagram Username</label>
                  <input
                    type="text"
                    name="instagram"
                    className="form-control"
                    value={formData.instagram}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Profile Picture (optional)</label>
                  <input
                    type="file"
                    name="avatar"
                    className="form-control"
                    accept="image/*"
                    onChange={handleChange}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2 fs-5 mt-3"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Add Freelancer"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAddNewFreelancerCard;
