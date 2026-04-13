import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { Helmet } from "react-helmet";
import { GoogleLogin } from "@react-oauth/google";

const Login = () => {
  const { login, googleLogin, user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState("");
  const [isValidated, setIsValidated] = useState(false);
  const [, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    const newErrors = [];

    // Email validation
    // const emailPattern = /^[a-zA-Z0-9._%+-]+@mnit\.ac\.in$/;
    if (!formData.email) {
      newErrors.push("Email is required");
    // } else if (!emailPattern.test(formData.email)) {
    //   newErrors.push("Please enter a valid MNIT email address");
    }

    // Password validation
    if (!formData.password) {
      newErrors.push("Password is required");
    } else if (formData.password.length < 6) {
      newErrors.push("Password must be at least 6 characters");
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsValidated(true);
    setSuccess("");
    setErrors([]);

    const formErrors = validateForm();
    setErrors(formErrors);

    if (formErrors.length === 0) {
      setLoading(true);
      try {
        const result = await login(formData.email, formData.password);
        // console.log("role : ", result.role);

        if (result.success) {
          setSuccess("Login successful! Redirecting...");
          setErrors([]);

          // ✅ Role-based redirection
          if (result.role === "admin") {
            navigate("/admin/marketplace");
          } else {
            navigate("/");
          }
        } else {
          // Show specific error for unverified account
          if (
            result.message &&
            result.message.toLowerCase().includes("not verified")
          ) {
            setErrors([
              "Your account is not verified. Please check your email for the OTP or register again after 1hr",
            ]);
          } else {
            setErrors([result.message || "Login failed. Please try again."]);
          }
        }
      } catch (err) {
        setErrors(["Network error. Please try again later."]);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="login-page">
      <Helmet>
        <title>Login-campora</title>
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
                  Welcome Back!
                </h1>
                <p
                  className="lead mb-4"
                  style={{ fontSize: "1.25rem", opacity: 0.95 }}
                >
                  Access your MNIT community dashboard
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
                        className="fas fa-sign-in-alt text-white"
                        style={{ fontSize: "2rem" }}
                      ></i>
                    </div>
                    <h2 className="fw-bold mb-2" style={{ color: "#1a237e" }}>
                      Sign In
                    </h2>
                    <p className="text-muted">Welcome back to MNIT Community</p>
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

                  <form
                    onSubmit={handleSubmit}
                    className={`needs-validation ${isValidated ? "was-validated" : ""
                      }`}
                    noValidate
                  >
                    <div className="mb-3">
                      <label
                        htmlFor="email"
                        className="form-label fw-semibold"
                        style={{ color: "#1a237e" }}
                      >
                        <i className="fas fa-envelope me-2"></i>Your Email
                      </label>
                      <input
                        type="email"
                        className="form-control form-control-lg rounded-3"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        // pattern="^[a-zA-Z0-9._%+-]+@mnit\.ac\.in$"
                        placeholder="Enter your email address"
                      />
                      <div className="invalid-feedback">
                        Please enter a valid MNIT email address.
                      </div>
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="password"
                        className="form-label fw-semibold"
                        style={{ color: "#1a237e" }}
                      >
                        <i className="fas fa-lock me-2"></i>Password
                      </label>
                      <div className="input-group">
                        <input
                          type={showPassword ? "text" : "password"}
                          className="form-control form-control-lg rounded-start-3"
                          id="password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          required
                          minLength="6"
                          placeholder="Enter your password"
                        />
                        <span
                          className="input-group-text bg-white rounded-end-3"
                          style={{ cursor: "pointer" }}
                          onClick={() => setShowPassword((prev) => !prev)}
                        >
                          {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </span>
                      </div>

                      <div className="invalid-feedback">
                        Password must be at least 6 characters.
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-lg w-100 rounded-3 fw-bold"
                      style={{
                        background: "linear-gradient(135deg, #1a237e, #ffc107)",
                        color: "white",
                        border: "none",
                        padding: "12px",
                      }}
                    >
                      <i className="fas fa-sign-in-alt me-2"></i>Sign In
                    </button>
                  </form>

                  {/* ====== OR Divider ====== */}
                  <div className="d-flex align-items-center my-4">
                    <hr className="flex-grow-1" style={{ borderColor: "#dee2e6" }} />
                    <span className="px-3 text-muted fw-semibold" style={{ fontSize: "0.9rem" }}>OR</span>
                    <hr className="flex-grow-1" style={{ borderColor: "#dee2e6" }} />
                  </div>

                  {/* ====== Google Sign-In Button ====== */}
                  <div className="d-flex justify-content-center">
                    <GoogleLogin
                      onSuccess={async (credentialResponse) => {
                        try {
                          const result = await googleLogin(credentialResponse.credential);
                          if (result.success) {
                            setSuccess("Google login successful! Redirecting...");
                            setErrors([]);
                            if (result.role === "admin") {
                              navigate("/admin/marketplace");
                            } else {
                              navigate("/");
                            }
                          } else {
                            setErrors([result.message || "Google login failed."]);
                          }
                        } catch (err) {
                          setErrors(["Google login failed. Please try again."]);
                        }
                      }}
                      onError={() => {
                        setErrors(["Google login failed. Please try again."]);
                      }}
                      theme="outline"
                      size="large"
                      width="100%"
                      text="signin_with"
                    />
                  </div>

                  <div className="text-center mt-3">
                    <Link
                      to="/forgot-password"
                      style={{ color: "#1a237e", textDecoration: "underline" }}
                    >
                      Forgot Password?
                    </Link>
                  </div>

                  <div className="text-center mt-4">
                    <p className="mb-0" style={{ color: "#6c757d" }}>
                      Don't have an account?{" "}
                      <a
                        href="/register"
                        className="fw-semibold"
                        style={{ color: "#1a237e", textDecoration: "none" }}
                      >
                        Create Account
                      </a>
                    </p>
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
