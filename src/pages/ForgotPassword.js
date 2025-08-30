import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

const ForgotPassword = () => {
  const { forgotPassword, resetPassword, user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: enter email, 2: enter OTP & new password, 3: done
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setSuccess("");
    // if (!email.match(/^[a-zA-Z0-9._%+-]+@mnit\.ac\.in$/)) {
    //   setErrors(["Please enter a valid MNIT email address."]);
    //   return;
    // }
    setLoading(true);
    try {
      const result = await forgotPassword(email);

      if (result.success) {
        setSuccess(result.message);
        setStep(2);
      } else {
        setErrors([result.message || "Failed to send OTP."]);
      }
    } catch (err) {
      setErrors(["Network error. Please try again later."]);
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setSuccess("");
    if (!otp.match(/^[0-9]{6}$/)) {
      setErrors(["Please enter the 6-digit OTP sent to your email."]);
      return;
    }
    if (!newPassword || newPassword.length < 6) {
      setErrors(["Password must be at least 6 characters."]);
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrors(["Passwords do not match."]);
      return;
    }
    setLoading(true);
    try {
      const result = await resetPassword(email, otp, newPassword);

      if (result.success) {
        setSuccess(result.message);
        setStep(3);
      } else {
        setErrors([result.message || "Failed to reset password."]);
      }
    } catch (err) {
      setErrors(["Network error. Please try again later."]);
    } finally {
      setLoading(false);
    }
  };

  if (step === 2) {
    return (
      <div className="forgot-password-page">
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
                        Reset Password
                      </h2>
                      <p className="text-muted">
                        Enter the OTP sent to your email and your new password
                      </p>
                    </div>
                    {errors.length > 0 && (
                      <div className="alert alert-danger">
                        {errors.map((error, idx) => (
                          <div key={idx}>{error}</div>
                        ))}
                      </div>
                    )}
                    {success && (
                      <div className="alert alert-success">{success}</div>
                    )}
                    <form onSubmit={handleResetSubmit}>
                      <div className="mb-3">
                        <label
                          htmlFor="otp"
                          className="form-label fw-semibold"
                          style={{ color: "#1a237e" }}
                        >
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
                        <div className="invalid-feedback">
                          Please enter the 6-digit OTP sent to your email.
                        </div>
                      </div>
                      <div className="mb-3">
                        <label
                          htmlFor="newPassword"
                          className="form-label fw-semibold"
                          style={{ color: "#1a237e" }}
                        >
                          New Password
                        </label>
                        <div className="input-group">
                          <input
                            type={showNewPassword ? "text" : "password"}
                            className="form-control form-control-lg rounded-3"
                            id="newPassword"
                            name="newPassword"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                            minLength={6}
                            placeholder="Enter new password"
                          />
                          <span
                            className="input-group-text bg-white rounded-end-3"
                            style={{ cursor: "pointer" }}
                            onClick={() => setShowNewPassword((prev) => !prev)}
                          >
                            {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                          </span>
                        </div>
                        <div className="invalid-feedback">
                          Password must be at least 6 characters.
                        </div>
                      </div>
                      <div className="mb-4">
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
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            minLength={6}
                            placeholder="Confirm new password"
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
                          Passwords must match.
                        </div>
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
                        {loading ? "Resetting..." : "Reset Password"}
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
  if (step === 3) {
    return (
      <div className="forgot-password-page">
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
                      Password Reset Complete!
                    </h2>
                    <p className="text-muted">
                      Your password has been reset. You can now{" "}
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
    <div className="forgot-password-page">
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
                      Forgot Password
                    </h2>
                    <p className="text-muted">
                      Enter your email to receive an OTP for password reset
                    </p>
                  </div>
                  {errors.length > 0 && (
                    <div className="alert alert-danger">
                      {errors.map((error, idx) => (
                        <div key={idx}>{error}</div>
                      ))}
                    </div>
                  )}
                  {success && (
                    <div className="alert alert-success">{success}</div>
                  )}
                  <form onSubmit={handleEmailSubmit}>
                    <div className="mb-4">
                      <label
                        htmlFor="email"
                        className="form-label fw-semibold"
                        style={{ color: "#1a237e" }}
                      >
                        Your Email
                      </label>
                      <input
                        type="email"
                        className="form-control form-control-lg rounded-3"
                        id="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        // pattern="^[a-zA-Z0-9._%+-]+@mnit\.ac\.in$"
                        placeholder="Enter your email address"
                      />
                      <div className="invalid-feedback">
                        Please enter a valid email address.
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
                      {loading ? "Sending OTP..." : "Send OTP"}
                    </button>
                  </form>
                  <div className="text-center mt-4">
                    <Link
                      to="/login"
                      style={{ color: "#1a237e", textDecoration: "underline" }}
                    >
                      Back to Login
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

export default ForgotPassword;
