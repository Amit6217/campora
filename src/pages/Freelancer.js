import React, { useEffect, useState } from "react";
import axios from "axios";
import { Helmet } from "react-helmet";

const Freelancer = () => {
  const [isAdmin] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const [freelancerData, setFreelancerData] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    tagline: "",
    experience: "",
    phone: "",
    instagram: "",
    avatar: null,
    category: "",
    email: "",
  });
  const [validated, setValidated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const categories = [
    { key: "design", name: "Design & Creative", icon: "bi-palette" },
    { key: "development", name: "Development & Tech", icon: "bi-code-slash" },
    { key: "writing", name: "Writing & Content", icon: "bi-pen" },
    { key: "tutoring", name: "Tutoring & Teaching", icon: "bi-book" },
    { key: "marketing", name: "Marketing & Business", icon: "bi-graph-up" },
    { key: "photography", name: "Photography & Video", icon: "bi-camera" },
  ];

  const fetchFreelancers = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/freelancer/approved`);
      setFreelancerData(res.data.freelancers || {});
    } catch (err) {
      console.error("Error fetching freelancers:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFreelancers();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidated(true);
    setError("");
    setSuccessMessage("");

    if (
      !formData.name ||
      !formData.category ||
      !formData.phone ||
      !/^\d{10}$/.test(formData.phone)
    ) {
      return;
    }

    setLoading(true);
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) data.append(key, value);
      });

      await axios.post(`${process.env.REACT_APP_BACKEND_URL}/freelancer/apply`, data, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setSuccessMessage("Form submitted check your mail!");
      setFormData({
        name: "",
        tagline: "",
        experience: "",
        phone: "",
        instagram: "",
        avatar: null,
        category: "",
        email: "",
      });
      setValidated(false);
      fetchFreelancers();

      // Wait 2 seconds before closing the modal so user sees the message
      setTimeout(() => {
        setShowPopup(false);
        setSuccessMessage("");
      }, 2000);
    } catch (err) {
      const msg =
        err.response?.data?.message || err.message || "Submission failed";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const FreelancerCard = ({ freelancer }) => (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
      <div className="freelancer-card card h-100 border-0 shadow-sm text-center">
        <img
          src={
            freelancer.avatar?.startsWith("http")
              ? freelancer.avatar
              : `data:image/jpeg;base64,${freelancer.avatar}`
          }
          className="card-img-top mx-auto mt-3 rounded-circle"
          alt={freelancer.name}
          style={{ width: "80px", height: "80px", objectFit: "cover" }}
        />
        <div className="card-body d-flex flex-column align-items-center">
          <h5 className="card-title mb-1">{freelancer.name}</h5>
          <p className="card-text mb-2">{freelancer.tagline}</p>
          {freelancer.experience && (
            <div className="mb-2">
              <i className="fas fa-briefcase me-1"></i> {freelancer.experience}+ months
            </div>
          )}
          <div className="d-flex gap-2 w-100 mt-auto justify-content-center">
            <a
              href={`https://wa.me/${freelancer.phone}`}
              className="btn btn-outline-success btn-sm flex-fill"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-whatsapp me-1"></i>WhatsApp
            </a>
            <a
              href={`https://instagram.com/${freelancer.instagram}`}
              className="btn btn-outline-primary btn-sm flex-fill"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram"></i>
            </a>
            {isAdmin && (
              <button
                className="btn btn-outline-danger btn-sm flex-fill"
                onClick={() =>
                  window.confirm(
                    "Are you sure you want to delete this freelancer listing?"
                  )
                }
              >
                <i className="fas fa-trash me-1"></i>Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const CategorySection = ({ category, freelancers }) => (
    <div className="mb-4">
      <h2 className="h4 mb-3" style={{ marginLeft: "3rem" }}>
        <i className={`bi ${category.icon} me-2`}></i> {category.name}
      </h2>
      <div className="row g-4">
        {freelancers.map((freelancer, index) => (
          <FreelancerCard key={index} freelancer={freelancer} />
        ))}
      </div>
    </div>
  );

  const faqItems = [
    {
      id: "faq1",
      question: "What is Campus Freelance?",
      answer: "Campus Freelance is a platform for MNIT students to offer and find freelance services within the campus community. Whether you need a designer, coder, tutor, or any other skill, you can find help here!",
    },
    {
      id: "faq2",
      question: "How do I join as a freelancer?",
      answer: 'Simply click the "Join Now" button above, fill out your details, you will get confirmation mail regarding your aaproval or rejection. You can showcase your skills, experience, and connect with others easily.',
    },
    {
      id: "faq3",
      question: "Is there any fee to use this platform?",
      answer: 'No, Campus Freelance is completely free for MNIT students. Our goal is to help you connect and grow your skills and network.',
    },
    {
      id: "faq4",
      question: "How can I contact a freelancer?",
      answer: 'Each freelancer profile has WhatsApp and Instagram links. Just click to connect directly and discuss your project or requirements!',
    },
  ];
  return (
    <div className="freelancer-page">
      <Helmet>
        <title>freelancer & sports-campora</title>
      </Helmet>
      <div className="navbar-spacer"></div>

      {/* Header Section */}
      <section
        className="freelancer-header hero py-5 text-center rounded-4"
        style={{
          background: "linear-gradient(135deg, #1a237e, #ffc107)",
          color: "#fff",
        }}
      >
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">Campus Freelance</h1>
          <p className="lead mb-4">
            Find and offer freelance services within the MNIT community.
          </p>

          <div
            className="join-us-card card shadow-lg border-0 rounded-4 p-4 mt-4"
            style={{
              maxWidth: "420px",
              background: "#fff",
              color: "#141E61",
              margin: "0 auto",
            }}
          >
            <h4 className="fw-bold mb-2" style={{ color: "#141E61" }}>
              Want to Join Us?
            </h4>
            <p className="mb-3" style={{ fontSize: "1.08rem" }}>
              Share your details and connect with us directly!
            </p>
            <div className="d-flex justify-content-center align-items-center">
              <button
                onClick={() => setShowPopup(true)}
                style={{
                  border: "3px solid green",
                  padding: "10px 20px",
                  borderRadius: "20px",
                  backgroundColor: "green",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "22px",
                  cursor: "pointer",
                }}
              >
                Join Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Freelancer Listing */}
      <section className="container py-5">
        {categories.map((category) => {
          const freelancers = freelancerData[category.key] || [];
          return freelancers.length > 0 ? (
            <CategorySection
              key={category.key}
              category={category}
              freelancers={freelancers}
            />
          ) : null;
        })}
      </section>

      {/* FAQ Section */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow border-0 rounded-4">
              <div className="card-body p-4">
                <h3
                  className="fw-bold mb-3 text-center"
                  style={{ color: "#141E61" }}
                >
                  Want to know about us?{" "}
                  <span style={{ color: "#FFC107" }}>Check it out!</span>
                </h3>
                <div className="accordion accordion-flush" id="faqAccordion">
                  {faqItems.map((item) => (
                    <div key={item.id} className="accordion-item">
                      <h2
                        className="accordion-header"
                        id={`${item.id}-heading`}
                      >
                        <button
                          className="accordion-button collapsed fw-semibold"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#${item.id}`}
                          aria-expanded="false"
                          aria-controls={item.id}
                        >
                          {item.question}
                        </button>
                      </h2>
                      <div
                        id={item.id}
                        className="accordion-collapse collapse"
                        aria-labelledby={`${item.id}-heading`}
                        data-bs-parent="#faqAccordion"
                      >
                        <div className="accordion-body">{item.answer}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPUP Modal */}
      {showPopup && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button
              className="close-button"
              onClick={() => setShowPopup(false)}
            >
              &times;
            </button>
            <h3 className="mb-3">Join as a Freelancer</h3>

            {error && <div className="alert alert-danger">{error}</div>}
            {successMessage && (
              <div className="alert alert-success">{successMessage}</div>
            )}

            <form
              onSubmit={handleSubmit}
              encType="multipart/form-data"
              noValidate
            >
              {/* Category */}
              <div className="mb-2">
                <select
                  className={`form-select ${validated && !formData.category ? "is-invalid" : ""
                    }`}
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat.key} value={cat.key}>
                      {cat.name}
                    </option>
                  ))}
                </select>

                <div className="invalid-feedback">Please select a category</div>
              </div>

              {/* Name */}
              <input
                type="text"
                name="name"
                className={`form-control mb-2 ${validated && !formData.name ? "is-invalid" : ""
                  }`}
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">Please enter your name</div>
              {/* Email */}
              <input
                type="email"
                name="email"
                className={`form-control mb-2 ${validated && !formData.email ? "is-invalid" : ""
                  }`}
                placeholder="Email ID"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <div className="invalid-feedback">Please enter your email</div>

              {/* Tagline */}
              <input
                type="text"
                name="tagline"
                className="form-control mb-2"
                placeholder="Tagline"
                value={formData.tagline}
                onChange={handleChange}
              />

              {/* Experience */}
              <input
                type="number"
                name="experience"
                className="form-control mb-2"
                placeholder="Experience(in months)"
                value={formData.experience}
                onChange={handleChange}
              />

              {/* Phone */}
              <input
                type="tel"
                name="phone"
                className={`form-control mb-2 ${validated &&
                    (!formData.phone || !/^\d{10}$/.test(formData.phone))
                    ? "is-invalid"
                    : ""
                  }`}
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
                pattern="[0-9]{10}"
              />
              <div className="invalid-feedback">
                Enter valid 10-digit phone number
              </div>

              {/* Instagram */}
              <input
                type="text"
                name="instagram"
                className="form-control mb-2"
                placeholder="Instagram Username"
                value={formData.instagram}
                onChange={handleChange}
              />

              {/* Avatar */}
              <input
                type="file"
                name="avatar"
                className="form-control mb-3"
                accept="image/*"
                onChange={handleChange}
              />

              <button
                type="submit"
                className="btn btn-success w-100"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* CSS styles for modal */}
      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0; left: 0;
          width: 100vw; height: 100vh;
          background: rgba(0,0,0,0.5);
          display: flex; align-items: center; justify-content: center;
          z-index: 1000;
        }

        .modal-content {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          width: 90%;
          max-width: 400px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          position: relative;
        }

        .close-button {
          position: absolute;
          top: 10px;
          right: 15px;
          background: none;
          border: none;
          font-size: 24px;
          font-weight: bold;
          color: #888;
          cursor: pointer;
        }

        .close-button:hover {
          color: #000;
        }
      `}</style>
    </div>
  );
};

export default Freelancer;
