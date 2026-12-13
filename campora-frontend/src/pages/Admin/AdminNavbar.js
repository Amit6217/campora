import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const Navbar = ({
  children,
  title = "Campora",
  // currentUser = null,
  flashMessages = {},
}) => {
  const { logout, user } = useAuth();
  const [alerts, setAlerts] = useState(flashMessages);

  const handleLogout = async () => {
    await logout();
  };

  useEffect(() => {
    // Set document title
    document.title = title;
  }, [title]);

  useEffect(() => {
    // Auto-dismiss flash messages
    const timers = [];
    Object.keys(alerts).forEach((type) => {
      if (alerts[type]) {
        const timer = setTimeout(() => {
          setAlerts((prev) => ({ ...prev, [type]: null }));
        }, 5000);
        timers.push(timer);
      }
    });

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [alerts]);

  const dismissAlert = (type) => {
    setAlerts((prev) => ({ ...prev, [type]: null }));
  };

  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg ocean-navbar shadow-sm fixed-top">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img
              src="/images/campora-logo.png"
              alt="Campora Logo"
              height="55"
              className="me-2"
              loading="eager"
            />
            <img
              src="/images/campora-name.jpg"
              alt="Campora name"
              height="45"
              className="me-2"
              loading="eager"
            />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <Link className="nav-link" to="/admin/all-users">
                  <i className="fas fa-users"></i> All Accounts
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/marketplace">
                  <i className="fas fa-store"></i> Marketplace
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/pending-freelancers">
                  <i className="fa-solid fa-hourglass-half"></i> Pending Approval
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/freelancer">
                  <i className="fas fa-user-tie"></i> Campus Freelance
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/shop">
                  <i className="fas fa-shopping-bag"></i> Uphaar Shop
                </Link>
              </li>

              {user ? (
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="/#"
                    id="userDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <i className="fas fa-user-circle me-1"></i>
                    {user.name || user.email}
                  </a>
                  <ul className="dropdown-menu" aria-labelledby="userDropdown">
                    <li>
                      <span className="dropdown-item-text small" style={{textAlign: 'center',width: '80%',fontWeight: 'bold'}}>
                        {user.role.toUpperCase()}
                      </span>
                    </li>
                    <li>
                      <span className="dropdown-item-text small">
                        {user.email}
                      </span>
                    </li>
                    {(user.department || user.year) && (
                      <li>
                        <span className="dropdown-item-text small">
                          {[user.department, user.year].filter(Boolean).join(" - ")}
                        </span>
                      </li>
                    )}
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <button className="dropdown-item" onClick={handleLogout}>
                        <i className="fas fa-sign-out-alt me-2"></i>Logout
                      </button>
                    </li>
                  </ul>
                </li>
              ) : (
                <></>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* Flash Messages */}
      <div className="flash-messages container-fluid">
        {alerts.success && (
          <div
            className="alert alert-success alert-dismissible fade show"
            role="alert"
          >
            {alerts.success}
            <button
              type="button"
              className="btn-close"
              onClick={() => dismissAlert("success")}
              aria-label="Close"
            ></button>
          </div>
        )}
        {alerts.error && (
          <div
            className="alert alert-danger alert-dismissible fade show"
            role="alert"
          >
            {alerts.error}
            <button
              type="button"
              className="btn-close"
              onClick={() => dismissAlert("error")}
              aria-label="Close"
            ></button>
          </div>
        )}
      </div>

      {/* Main Content */}
      <main className="container-fluid py-4">{children}</main>
    </div>
  );
};

export default Navbar;
