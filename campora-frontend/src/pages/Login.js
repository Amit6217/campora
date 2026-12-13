import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Helmet } from "react-helmet";
import { GoogleLogin } from "@react-oauth/google";

const Login = () => {
  const { googleLogin, user } = useAuth();
  const navigate = useNavigate();
  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === "admin") {
        navigate("/admin/marketplace");
      } else {
        navigate("/");
      }
    }
  }, [user, navigate]);

  const handleGoogleSuccess = async (credentialResponse) => {
    if (!credentialResponse?.credential) {
      setErrors(["Google authentication did not return a credential."]);
      return;
    }

    setLoading(true);
    setErrors([]);
    setSuccess("");

    try {
      const result = await googleLogin(credentialResponse.credential);
      if (result.success) {
        setSuccess(result.message || "Authentication successful! Redirecting...");
        if (result.role === "admin") {
          navigate("/admin/marketplace");
        } else {
          navigate("/");
        }
      } else {
        setErrors([result.message || "Google authentication failed."]);
      }
    } catch (err) {
      setErrors(["Google authentication failed. Please try again."]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <Helmet>
        <title>Sign In - Campora</title>
      </Helmet>
      <section
        className="auth-hero py-5"
        style={{
          background: "linear-gradient(135deg, #141E61, #ffc107)",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-lg-5 col-md-6 mb-5 mb-md-0">
              <div className="text-center text-white">
                <h1
                  className="display-4 fw-bold mb-3"
                  style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}
                >
                  Welcome to Campora
                </h1>
                <p
                  className="lead mb-4"
                  style={{ fontSize: "1.25rem", opacity: 0.95 }}
                >
                  Sign in or create an account to access your MNIT community dashboard
                </p>
                <div className="features-list text-start">
                  <div className="feature-item d-flex align-items-center mb-3">
                    <i
                      className="fas fa-shopping-cart me-3"
                      style={{ fontSize: "1.5rem", color: "#ffc107" }}
                    ></i>
                    <span>Buy and sell campus items</span>
                  </div>
                  <div className="feature-item d-flex align-items-center mb-3">
                    <i
                      className="fas fa-handshake me-3"
                      style={{ fontSize: "1.5rem", color: "#ffc107" }}
                    ></i>
                    <span>Connect with freelancers</span>
                  </div>
                  <div className="feature-item d-flex align-items-center mb-3">
                    <i
                      className="fas fa-briefcase me-3"
                      style={{ fontSize: "1.5rem", color: "#ffc107" }}
                    ></i>
                    <span>Find freelance opportunities</span>
                  </div>
                  <div className="feature-item d-flex align-items-center">
                    <i
                      className="fas fa-graduation-cap me-3"
                      style={{ fontSize: "1.5rem", color: "#ffc107" }}
                    ></i>
                    <span>Explore Clubs and Sports of MNIT</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-5 col-md-6">
              <div
                className="auth-card card border-0 shadow-lg rounded-4"
                style={{
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div className="card-body p-4 p-md-5">
                  <div className="text-center mb-4">
                    <div
                      className="auth-icon mb-3"
                      style={{
                        width: "80px",
                        height: "80px",
                        background: "linear-gradient(135deg, #1a237e, #ffc107)",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto",
                      }}
                    >
                      <i
                        className="fas fa-user-check text-white"
                        style={{ fontSize: "2rem" }}
                      ></i>
                    </div>
                    <h2 className="fw-bold mb-2" style={{ color: "#1a237e" }}>
                      Sign In / Register
                    </h2>
                    <p className="text-muted">
                      Continue with your Google account to sign in or register
                    </p>
                  </div>

                  {errors.length > 0 && (
                    <div className="alert alert-danger">
                      {errors.map((error, index) => (
                        <div key={index}>{error}</div>
                      ))}
                    </div>
                  )}

                  {success && (
                    <div className="alert alert-success">{success}</div>
                  )}

                  {loading ? (
                    <div className="text-center py-3">
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Signing in...</span>
                      </div>
                      <p className="text-muted mt-2 mb-0">Completing sign-in...</p>
                    </div>
                  ) : (
                    <div className="d-flex justify-content-center my-4">
                      <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={() => {
                          setErrors(["Google authentication failed. Please try again."]);
                        }}
                        theme="outline"
                        size="large"
                        width="300"
                        text="continue_with"
                      />
                    </div>
                  )}

                  <div className="text-center mt-4">
                    <Link
                      to="/"
                      className="fw-semibold"
                      style={{ color: "#1a237e", textDecoration: "none" }}
                    >
                      <i className="fas fa-arrow-left me-2"></i>Back to Home
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;
