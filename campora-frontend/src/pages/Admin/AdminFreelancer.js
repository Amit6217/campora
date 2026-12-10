import React, { useEffect, useState } from "react";
import axios from "axios";
import { Helmet } from "react-helmet";

const FreelancerAdmin = () => {
  const [isAdmin] = useState(true); // Always true for admin
  const [freelancerData, setFreelancerData] = useState({});
  const [loading, setLoading] = useState(false);

  const categories = [
    { key: "tutoring", name: "Tutor & Teachers", icon: "bi-book" },
    { key: "development", name: "Web Developers", icon: "bi-code-slash" },
    { key: "photography", name: "Photographer", icon: "bi-camera" },
    { key: "editor", name: "Video Editors", icon: "bi-film" },
    { key: "design", name: "Graphics & Canva Designers", icon: "bi-palette" },
    { key: "writing", name: "Writing Assistants", icon: "bi-pen" },
    { key: "marketing", name: "Marketing & Finance Consultants", icon: "bi-graph-up" },
    { key: "painter", name: "Artists & Painters", icon: "bi-brush-fill" },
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

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this freelancer?")) return;
    try {
      await axios.delete(`${process.env.REACT_APP_BACKEND_URL}/freelancer/${id}`, {
        withCredentials: true,
      });
      fetchFreelancers(); // refresh after delete
    } catch (err) {
      console.error("Error deleting freelancer:", err);
      alert("Failed to delete freelancer.");
    }
  };

  const FreelancerCard = ({ freelancer }) => (
    <div className="col-6 col-md-4 col-lg-3">
      <div className="freelancer-card card h-100 border-0 shadow-sm text-center">
        <img
          src={freelancer.avatar?.startsWith("http")
            ? freelancer.avatar
            : freelancer.avatar
            ? `data:image/jpeg;base64,${freelancer.avatar}`
            : `/images/user.jpg`}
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
              className="btn btn-success btn-sm flex-fill"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-whatsapp"></i>
            </a>
            <a
              href={`https://instagram.com/${freelancer.instagram}`}
              className="btn btn-primary btn-sm flex-fill"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href={`mailto:${freelancer.email}`}
              className="btn btn-secondary btn-sm flex-fill"
            >
              <i className="fa-solid fa-envelope"></i>
            </a>
            {isAdmin && (
              <button
                className="btn btn-outline-danger btn-sm flex-fill"
                onClick={() => handleDelete(freelancer._id)}
              >
                <i className="fas fa-trash me-1"></i>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const CategorySection = ({ category, freelancers }) => (
    <div className="mb-4 category-section">
      <h2 className="h4 mb-3" style={{ marginLeft: "1rem" }}>
        <i className={`bi ${category.icon} me-2`}></i> {category.name}
      </h2>
      <div className="row g-4">
        {freelancers.map((freelancer) => (
          <FreelancerCard key={freelancer._id} freelancer={freelancer} />
        ))}
      </div>
    </div>
  );

  return (
    <div className="freelancer-page">
      <Helmet>
        <title>Admin - Campus Freelance</title>
      </Helmet>
      <div className="navbar-spacer"></div>
      <section className="container py-5">
        {loading && <p>Loading...</p>}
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
    </div>
  );
};

export default FreelancerAdmin;
