import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { Helmet } from "react-helmet";

const Register = () => {
  const { register, verifyOTP, user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    branch: "",
    year: "",
    rollNumber: "",
    phoneNumber: "",
    role: "user", // ✅ default role
  });
  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState("");
  const [isValidated, setIsValidated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: registration, 2: OTP
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const branches = [
    { value: "CSE", label: "Computer Science & Engineering" },
    { value: "ECE", label: "Electronics & Communication Engineering" },
    { value: "ME", label: "Mechanical Engineering" },
    { value: "CE", label: "Civil Engineering" },
    { value: "EE", label: "Electrical Engineering" },
    { value: "CHEM", label: "Chemical Engineering" },
    { value: "META", label: "Metallurgical & Materials Engineering" },
    { value: "AIDE", label: "AI & Data Science" },
    { value: "ARCHI", label: "Architecture" },
    { value: "Others", label: "Others" },
  ];

  const years = [
    { value: 2021, label: "2021 (4th Year)" },
    { value: 2022, label: "2022 (3rd Year)" },
    { value: 2023, label: "2023 (2nd Year)" },
    { value: 2024, label: "2024 (1st Year)" },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    const newErrors = [];

    if (!formData.firstName.trim()) newErrors.push("First name is required");
    if (!formData.lastName.trim()) newErrors.push("Last name is required");

    const emailPattern = /^[a-zA-Z0-9._%+-]+@mnit\.ac\.in$/;
    if (!formData.email) {
      newErrors.push("Email is required");
    } else if (!emailPattern.test(formData.email)) {
      newErrors.push("Please enter a valid MNIT email address");
    }

    if (!formData.password) {
      newErrors.push("Password is required");
    } else if (formData.password.length < 6) {
      newErrors.push("Password must be at least 6 characters");
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.push("Passwords do not match");
    }

    if (!formData.branch) newErrors.push("Please select your branch");
    if (!formData.year) newErrors.push("Please select your year");
    if (!formData.rollNumber.trim()) newErrors.push("Roll number is required");

    const phonePattern = /^[6-9]\d{9}$/;
    if (!formData.phoneNumber) {
      newErrors.push("Phone number is required");
    } else if (!phonePattern.test(formData.phoneNumber)) {
      newErrors.push("Please enter a valid 10-digit phone number");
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
        const result = await register({
          email: formData.email,
          username: formData.firstName + " " + formData.lastName,
          password: formData.password,
          department: formData.branch,
          year: parseInt(formData.year),
          phone: formData.phoneNumber,
          role: "user", // ✅ send role to backend
        });

        if (result.success) {
          setSuccess(result.message);
          setStep(2);
        } else {
          setErrors([
            result.message || "Registration failed. Please try again.",
          ]);
        }
      } catch (err) {
        setErrors(["Network error. Please try again later."]);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors([]);
    setSuccess("");

    try {
      const result = await verifyOTP(formData.email, otp);
      if (result.success) {
        setSuccess(result.message);
        setStep(3);
      } else {
        setErrors([result.message || "OTP verification failed."]);
      }
    } catch (err) {
      setErrors(["Network error. Please try again later."]);
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: OTP Verification
  if (step === 2) {
    return (
      <div className="register-page">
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
              <div className="col-lg-6 col-md-8">
                <div
                  className="auth-card card border-0 shadow-lg rounded-4"
                  style={{
                    background: "rgba(255, 255, 255, 0.95)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div className="card-body p-4 p-md-5">
                    <div className="text-center mb-4">
                      <h2 className="fw-bold mb-2" style={{ color: "#1a237e" }}>
                        Verify Your Email
                      </h2>
                      <p className="text-muted">
                        Enter the OTP sent to your email address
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
                    <form onSubmit={handleOtpSubmit}>
                      <div className="mb-4">
                        <label htmlFor="otp" className="form-label fw-semibold">
                          OTP
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-lg rounded-3"
                          id="otp"
                          name="otp"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                          required
                          pattern="^[0-9]{6}$"
                          placeholder="Enter the 6-digit OTP"
                        />
                      </div>
                      <button
                        type="submit"
                        className="btn btn-lg w-100 rounded-3 fw-bold"
                        style={{
                          background:
                            "linear-gradient(135deg, #1a237e, #ffc107)",
                          color: "white",
                          border: "none",
                          padding: "12px",
                        }}
                        disabled={loading}
                      >
                        {loading ? "Verifying..." : "Verify OTP"}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // STEP 3: Complete
  if (step === 3) {
    return (
      <div className="register-page">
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
              <div className="col-lg-6 col-md-8">
                <div
                  className="auth-card card border-0 shadow-lg rounded-4"
                  style={{
                    background: "rgba(255, 255, 255, 0.95)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div className="card-body p-4 p-md-5 text-center">
                    <h2 className="fw-bold mb-2" style={{ color: "#1a237e" }}>
                      Registration Complete!
                    </h2>
                    <p className="text-muted">
                      Your account has been verified. You can now{" "}
                      <Link to="/login">log in</Link>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }
  return (
    <div className="register-page">
      <Helmet>
        <title>Register-campora</title>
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
                  Join MNIT Hub!
                </h1>
                <p
                  className="lead mb-4"
                  style={{ fontSize: "1.25rem", opacity: 0.95 }}
                >
                  Create your account and become part of the MNIT community
                </p>
                <div className="features-list text-start">
                  <div className="feature-item d-flex align-items-center mb-3">
                    <i
                      className="fas fa-graduation-cap me-3"
                      style={{ fontSize: "1.5rem", color: "#ffc107" }}
                    ></i>
                    <span>Access academic resources</span>
                  </div>
                  <div className="feature-item d-flex align-items-center mb-3">
                    <i
                      className="fas fa-store me-3"
                      style={{ fontSize: "1.5rem", color: "#ffc107" }}
                    ></i>
                    <span>Use campus marketplace</span>
                  </div>
                  <div className="feature-item d-flex align-items-center mb-3">
                    <i
                      className="fas fa-users me-3"
                      style={{ fontSize: "1.5rem", color: "#ffc107" }}
                    ></i>
                    <span>Connect with clubs and societies</span>
                  </div>
                  <div className="feature-item d-flex align-items-center">
                    <i
                      className="fas fa-user-tie me-3"
                      style={{ fontSize: "1.5rem", color: "#ffc107" }}
                    ></i>
                    <span>Find freelance opportunities</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6 col-md-6">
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
                        className="fas fa-user-plus text-white"
                        style={{ fontSize: "2rem" }}
                      ></i>
                    </div>
                    <h2 className="fw-bold mb-2" style={{ color: "#1a237e" }}>
                      Create Account
                    </h2>
                    <p className="text-muted">Join the MNIT Community today</p>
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
                    {/* Name Fields */}
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label
                          htmlFor="firstName"
                          className="form-label fw-semibold"
                          style={{ color: "#1a237e" }}
                        >
                          <i className="fas fa-user me-2"></i>First Name
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-lg rounded-3"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          placeholder="Enter first name"
                        />
                        <div className="invalid-feedback">
                          Please enter your first name.
                        </div>
                      </div>
                      <div className="col-md-6 mb-3">
                        <label
                          htmlFor="lastName"
                          className="form-label fw-semibold"
                          style={{ color: "#1a237e" }}
                        >
                          Last Name
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-lg rounded-3"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          placeholder="Enter last name"
                        />
                        <div className="invalid-feedback">
                          Please enter your last name.
                        </div>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                      <label
                        htmlFor="email"
                        className="form-label fw-semibold"
                        style={{ color: "#1a237e" }}
                      >
                        <i className="fas fa-envelope me-2"></i>MNIT Email
                      </label>
                      <input
                        type="email"
                        className="form-control form-control-lg rounded-3"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        pattern="^[a-zA-Z0-9._%+-]+@mnit\.ac\.in$"
                        placeholder="your.email@mnit.ac.in"
                      />
                      <div className="invalid-feedback">
                        Please enter a valid MNIT email address.
                      </div>
                    </div>

                    {/* Password Fields */}
                    <div className="row">
                      <div className="col-md-6 mb-3">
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
                            placeholder="Create password"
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
                      <div className="col-md-6 mb-3">
                        <label
                          htmlFor="confirmPassword"
                          className="form-label fw-semibold"
                          style={{ color: "#1a237e" }}
                        >
                          Confirm Password
                        </label>
                        <div className="input-group">
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            className="form-control form-control-lg rounded-3"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            placeholder="Confirm password"
                          />
                          <span
                            className="input-group-text bg-white rounded-end-3"
                            style={{ cursor: "pointer" }}
                            onClick={() =>
                              setShowConfirmPassword((prev) => !prev)
                            }
                          >
                            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                          </span>
                        </div>
                        <div className="invalid-feedback">
                          Please confirm your password.
                        </div>
                      </div>
                    </div>

                    {/* Academic Info */}
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label
                          htmlFor="branch"
                          className="form-label fw-semibold"
                          style={{ color: "#1a237e" }}
                        >
                          <i className="fas fa-graduation-cap me-2"></i>Branch
                        </label>
                        <select
                          className="form-select form-select-lg rounded-3"
                          id="branch"
                          name="branch"
                          value={formData.branch}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select Branch</option>
                          {branches.map((branch, index) => (
                            <option key={index} value={branch.value}>
                              {branch.label}
                            </option>
                          ))}
                        </select>
                        <div className="invalid-feedback">
                          Please select your branch.
                        </div>
                      </div>
                      <div className="col-md-6 mb-3">
                        <label
                          htmlFor="year"
                          className="form-label fw-semibold"
                          style={{ color: "#1a237e" }}
                        >
                          Year
                        </label>
                        <select
                          className="form-select form-select-lg rounded-3"
                          id="year"
                          name="year"
                          value={formData.year}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select Year</option>
                          {years.map((year, index) => (
                            <option key={index} value={year.value}>
                              {year.label}
                            </option>
                          ))}
                        </select>
                        <div className="invalid-feedback">
                          Please select your year.
                        </div>
                      </div>
                    </div>

                    {/* Additional Info */}
                    <div className="row">
                      <div className="col-md-6 mb-4">
                        <label
                          htmlFor="rollNumber"
                          className="form-label fw-semibold"
                          style={{ color: "#1a237e" }}
                        >
                          <i className="fas fa-id-card me-2"></i>Roll Number
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-lg rounded-3"
                          id="rollNumber"
                          name="rollNumber"
                          value={formData.rollNumber}
                          onChange={handleChange}
                          required
                          placeholder="Enter roll number"
                        />
                        <div className="invalid-feedback">
                          Please enter your roll number.
                        </div>
                      </div>
                      <div className="col-md-6 mb-4">
                        <label
                          htmlFor="phoneNumber"
                          className="form-label fw-semibold"
                          style={{ color: "#1a237e" }}
                        >
                          <i className="fas fa-phone me-2"></i>Phone Number
                        </label>
                        <input
                          type="tel"
                          className="form-control form-control-lg rounded-3"
                          id="phoneNumber"
                          name="phoneNumber"
                          value={formData.phoneNumber}
                          onChange={handleChange}
                          required
                          pattern="[6-9][0-9]{9}"
                          placeholder="Enter phone number"
                        />
                        <div className="invalid-feedback">
                          Please enter a valid 10-digit phone number.
                        </div>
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
                      disabled={loading}
                    >
                      {loading ? "Registering..." : "Create Account"}
                    </button>
                  </form>

                  <div className="text-center mt-4">
                    <p className="mb-0" style={{ color: "#6c757d" }}>
                      Already have an account?{" "}
                      <Link
                        to="/login"
                        className="fw-semibold"
                        style={{ color: "#1a237e", textDecoration: "none" }}
                      >
                        Sign In
                      </Link>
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

export default Register;
