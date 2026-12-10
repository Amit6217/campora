import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminPendingFreelancers = () => {
  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [alert, setAlert] = useState({ type: "", message: "" });

  // Fetch pending and approved freelancers
  const fetchPending = async () => {
    setLoading(true);
    try {
      const [pendingRes, approvedRes] = await Promise.all([
        axios.get(`${process.env.REACT_APP_BACKEND_URL}/freelancer/pending`, {
          withCredentials: true,
        }),
        axios.get(`${process.env.REACT_APP_BACKEND_URL}/freelancer/approved`, {
          withCredentials: true,
        }),
      ]);
      setPending(pendingRes.data.freelancers);
      // Flatten approved object by category
      const approvedList = Object.values(
        approvedRes.data.freelancers || {}
      ).flat();
      setApproved(approvedList);
    } catch (err) {
      setAlert({ type: "danger", message: "Error fetching freelancers." });
      console.error("Error fetching freelancers:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    if (!window.confirm("Approve this freelancer?")) return;
    setProcessingId(id);
    setAlert({ type: "info", message: "Approving freelancer..." });
    try {
      await axios.put(
        `${process.env.REACT_APP_BACKEND_URL}/freelancer/approve/${id}`,
        {},
        { withCredentials: true }
      );
      setAlert({ type: "success", message: "Freelancer approved!" });
      fetchPending();
    } catch (err) {
      setAlert({ type: "danger", message: "Error approving freelancer." });
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm("Reject this freelancer?")) return;
    setProcessingId(id);
    setAlert({ type: "info", message: "Rejecting freelancer..." });
    try {
      await axios.put(
        `${process.env.REACT_APP_BACKEND_URL}/freelancer/reject/${id}`,
        {},
        { withCredentials: true }
      );
      setAlert({ type: "success", message: "Freelancer rejected." });
      fetchPending();
    } catch (err) {
      setAlert({ type: "danger", message: "Error rejecting freelancer." });
    } finally {
      setProcessingId(null);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-center fw-bold">
        Pending Freelancer Applications
      </h2>

      {alert.message && (
        <div className={`alert alert-${alert.type} text-center`} role="alert">
          {alert.message}
        </div>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : pending.length === 0 ? (
        <p className="text-center text-muted">No pending applications.</p>
      ) : (
        <div className="row">
          {pending.map((item) => (
            <div className="col-md-4 mb-4" key={item._id}>
              <div className="card shadow-sm">
                <div className="card-body text-center">
                  <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                      item.name
                    )}&background=random`}
                    alt={item.name}
                    className="rounded-circle mb-2"
                    width="70"
                  />
                  <h5>{item.name}</h5>
                  <p className="text-muted">{item.tagline}</p>
                  <p>
                    <strong>Category:</strong> {item.category}
                    <br />
                    <strong>Experience:</strong> {item.experience}
                    <br />
                    <strong>Phone:</strong> {item.phone}
                    <br />
                    <strong>Instagram:</strong> {item.instagram}
                  </p>
                  <div className="d-flex justify-content-between gap-2 mt-3">
                    <button
                      className="btn btn-success w-100"
                      onClick={() => handleApprove(item._id)}
                      disabled={processingId === item._id}
                    >
                      {processingId === item._id ? "Processing..." : "Approve"}
                    </button>
                    <button
                      className="btn btn-danger w-100"
                      onClick={() => handleReject(item._id)}
                      disabled={processingId === item._id}
                    >
                      {processingId === item._id ? "Processing..." : "Reject"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <hr className="my-5" />

      <h2 className="mb-4 text-center fw-bold">Approved Freelancers</h2>
      {approved.length === 0 ? (
        <p className="text-center text-muted">No approved freelancers yet.</p>
      ) : (
        <div className="row">
          {approved.map((item) => (
            <div className="col-md-4 mb-4" key={item._id}>
              <div className="card shadow-sm">
                <div className="card-body text-center">
                  <img
                    src={
                      item.avatar
                        ? item.avatar.startsWith("http")
                          ? item.avatar
                          : `data:image/jpeg;base64,${item.avatar}`
                        : "/images/user.jpg"
                    }
                    className="card-img-top mx-auto mt-3 rounded-circle"
                    alt={item.name}
                    style={{ width: "80px", height: "80px", objectFit: "cover" }}
                  />
                  <h5>{item.name}</h5>
                  <p className="text-muted">{item.tagline}</p>
                  <p>
                    <strong>Category:</strong> {item.category}
                    <br />
                    <strong>Experience:</strong> {item.experience}
                    <br />
                    <strong>Phone:</strong> {item.phone}
                    <br />
                    <strong>Instagram:</strong> {item.instagram}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminPendingFreelancers;
