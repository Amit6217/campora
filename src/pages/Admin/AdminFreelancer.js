import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminFreelancer = () => {
  const [freelancerData, setFreelancerData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAdmin] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedFreelancer, setSelectedFreelancer] = useState(null);
  const [selectedCategoryKey, setSelectedCategoryKey] = useState("");
  const Navigate = useNavigate();

  const categories = [
    { key: "design", name: "Design & Creative", icon: "bi-palette" },
    { key: "development", name: "Development & Tech", icon: "bi-code-slash" },
    { key: "writing", name: "Writing & Content", icon: "bi-pen" },
    { key: "tutoring", name: "Tutoring & Teaching", icon: "bi-book" },
    { key: "marketing", name: "Marketing & Business", icon: "bi-graph-up" },
    { key: "photography", name: "Photography & Video", icon: "bi-camera" },
  ];

  useEffect(() => {
    const fetchFreelancers = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/admin/freelancer`, {
          withCredentials: true,
        });
        if (res.data.success) {
          setFreelancerData(res.data.freelancers);
        } else {
          setError("Failed to fetch freelancers.");
        }
      } catch (err) {
        console.error(err);
        setError("Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchFreelancers();
  }, []);

  const confirmDelete = (freelancer, categoryKey) => {
    setSelectedFreelancer(freelancer);
    setSelectedCategoryKey(categoryKey);
    setShowConfirm(true);
  };

  const deleteConfirmed = async () => {
    try {
      await axios.delete(`${process.env.REACT_APP_BACKEND_URL}/admin/freelancer/${selectedFreelancer._id}`, {
        withCredentials: true,
      });

      setFreelancerData((prevData) => {
        const updatedCategory = prevData[selectedCategoryKey].filter(
          (f) => f._id !== selectedFreelancer._id
        );
        return { ...prevData, [selectedCategoryKey]: updatedCategory };
      });

      setShowConfirm(false);
      setSelectedFreelancer(null);
      setSelectedCategoryKey("");
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Failed to delete freelancer.");
    }
  };

  const FreelancerCard = ({ freelancer, categoryKey }) => {
    const getInitials = (name) => {
      const names = name.trim().split(" ");
      const first = names[0]?.[0]?.toUpperCase() || "";
      const last = names.length > 1 ? names[names.length - 1]?.[0]?.toUpperCase() : "";
      return first + last;
    };

    const getRandomColor = (seed) => {
      const colors = [
        "#FF5733", "#33B5E5", "#FFC107", "#8E44AD", "#00C851", "#FF4444", "#FF8800",
        "#20c997", "#6610f2", "#4CAF50", "#009688", "#607D8B", "#FF9800", "#795548",
        "#3F51B5", "#2196F3", "#E91E63", "#9C27B0", "#F44336", "#CDDC39", "#FF6F00",
        "#00ACC1", "#00E676", "#8BC34A", "#F50057", "#D32F2F", "#C2185B", "#7B1FA2",
        "#512DA8", "#303F9F", "#1976D2", "#0288D1", "#0097A7", "#00796B", "#388E3C",
        "#689F38", "#AFB42B", "#FBC02D", "#FFA000", "#F57C00", "#E64A19", "#5D4037",
        "#616161", "#455A64", "#673AB7", "#9E9D24", "#009688", "#26A69A", "#00B8D4",
        "#5E35B1",
      ];
      const index = seed.charCodeAt(0) % colors.length;
      return colors[index];
    };

    const initials = getInitials(freelancer.name);
    const bgColor = getRandomColor(freelancer.name);

    return (
      <div className="col-12 col-sm-6 col-md-4 col-lg-3">
        <div className="freelancer-card card h-100 border-0 shadow-sm text-center">
          <div
            className="mx-auto mt-3 d-flex justify-content-center align-items-center"
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: bgColor,
              color: "#fff",
              fontSize: "28px",
              fontWeight: "bold",
              border: "4px solid #ffc107",
              userSelect: "none",
            }}
          >
            {initials}
          </div>
          <div className="card-body d-flex flex-column align-items-center">
            <h5 className="card-title mb-1">{freelancer.name}</h5>
            <p className="card-text mb-2">{freelancer.tagline}</p>
            {freelancer.experience && (
              <div className="mb-2">
                <i className="fas fa-briefcase me-1"></i> {freelancer.experience}+ years Experience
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
                  onClick={() => confirmDelete(freelancer, categoryKey)}
                >
                  <i className="fas fa-trash me-1"></i>Delete
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const CategorySection = ({ category, freelancers }) => (
    <div className="mb-4">
      <div className="d-flex justify-content-between align-items-center px-3">
        <h2 className="h4">
          <i className={`bi ${category.icon} me-2`}></i>
          {category.name}
        </h2>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => Navigate("/admin/addnew")}
          >
            Add New
          </button>
          <button className="btn btn-outline-secondary btn-sm">View All</button>
        </div>
      </div>
      <div className="row g-4 mt-2">
        {freelancers.map((freelancer, index) => (
          <FreelancerCard
            key={index}
            freelancer={freelancer}
            categoryKey={category.key}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="freelancer-page">
      <div className="navbar-spacer"></div>
      <section className="freelancer-section container py-5">
        {loading && <p>Loading freelancers...</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading &&
          categories.map((category) => {
            const categoryFreelancers = freelancerData[category.key];
            if (categoryFreelancers && categoryFreelancers.length > 0) {
              return (
                <CategorySection
                  key={category.key}
                  category={category}
                  freelancers={categoryFreelancers}
                />
              );
            }
            return null;
          })}

        {!loading &&
          Object.values(freelancerData).every((arr) => arr.length === 0) && (
            <div className="text-center py-5">
              <i className="fas fa-users fa-3x text-muted mb-3"></i>
              <h3>No Freelancers Listed Yet</h3>
              <p className="text-muted">
                Be the first to join our freelancer community!
              </p>
            </div>
          )}
      </section>

      {/* Custom Confirm Modal */}
      {showConfirm && (
        <div className="modal-backdrop d-flex justify-content-center align-items-center">
          <div className="modal-content bg-white p-4 rounded shadow" style={{ width: "300px" }}>
            <h5 className="mb-3">Confirm Delete</h5>
            <p>Are you sure you want to delete <strong>{selectedFreelancer?.name}</strong>?</p>
            <div className="d-flex justify-content-end gap-2">
              <button className="btn btn-secondary btn-sm" onClick={() => setShowConfirm(false)}>
                Cancel
              </button>
              <button className="btn btn-danger btn-sm" onClick={deleteConfirmed}>
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

<style>{`
  .modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1055;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.4);
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .modal-content {
    animation: fadeIn 0.3s ease-in-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.95); }
    to { opacity: 1; transform: scale(1); }
  }

  .freelancer-card .initials-avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    color: #fff;
    font-size: 28px;
    font-weight: bold;
    border: 4px solid #ffc107;
    display: flex;
    align-items: center;
    justify-content: center;
    user-select: none;
    margin: auto;
    margin-top: 12px;
  }
`}</style>


export default AdminFreelancer;
