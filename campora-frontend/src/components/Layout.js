import React, { useState, useEffect, useRef } from "react";
import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Layout = ({
  title = "Campora-one stop solution for MNIT Students",
  currentUser = null,
  flashMessages = {},
}) => {
  const { logout } = useAuth();
  const [alerts, setAlerts] = useState(flashMessages);
  const navbarCollapseRef = useRef(null);

  const handleLogout = async () => {
    await logout();
  };

  useEffect(() => {
    document.title = title;
  }, [title]);

  useEffect(() => {
    const timers = [];
    Object.keys(alerts).forEach((type) => {
      if (alerts[type]) {
        const timer = setTimeout(() => {
          setAlerts((prev) => ({ ...prev, [type]: null }));
        }, 5000);
        timers.push(timer);
      }
    });

    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [alerts]);

  const dismissAlert = (type) => {
    setAlerts((prev) => ({ ...prev, [type]: null }));
  };

  // Collapse navbar on link click (for mobile)
  const handleNavLinkClick = () => {
    if (window.innerWidth < 992 && navbarCollapseRef.current) {
      // Bootstrap 5 uses Collapse class
      const collapseEl = navbarCollapseRef.current;
      if (collapseEl.classList.contains("show")) {
        // Use Bootstrap's collapse API if available
        if (window.bootstrap && window.bootstrap.Collapse) {
          const bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(collapseEl);
          bsCollapse.hide();
        } else {
          // Fallback: remove 'show' class
          collapseEl.classList.remove("show");
        }
      }
    }
  };

  return (
    <div className="app-wrapper">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg ocean-navbar shadow-sm fixed-top">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/" onClick={handleNavLinkClick}>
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
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav" ref={navbarCollapseRef}>
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item">
                <Link className="nav-link" to="/" onClick={handleNavLinkClick}>
                  <i className="fas fa-home"></i> Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/library" onClick={handleNavLinkClick}>
                  <i className="fas fa-book"></i> Library
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/shop" onClick={handleNavLinkClick}>
                  <i className="fas fa-shopping-bag"></i> Uphaar
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/marketplace" onClick={handleNavLinkClick}>
                  <i className="fas fa-store"></i> Marketplace
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/freshersguide" onClick={handleNavLinkClick}>
                  <i className="fas fa-graduation-cap"></i> Freshers Zone
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/clubs" onClick={handleNavLinkClick}>
                  <i className="fas fa-users"></i> Clubs
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/freelancer" onClick={handleNavLinkClick}>
                  <i className="fas fa-user-tie"></i> Campus Freelance
                </Link>
              </li>

              {currentUser ? (
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="/#"
                    id="userDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                  >
                    <i className="fas fa-user-circle me-1"></i>
                    {currentUser.name || currentUser.email}
                  </a>
                  <ul className="dropdown-menu" aria-labelledby="userDropdown">
                    <li>
                      <span className="dropdown-item-text small">
                        {currentUser.email}
                      </span>
                    </li>
                    <li>
                      <span className="dropdown-item-text small">
                        {currentUser.department} - {currentUser.year}
                      </span>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <button className="dropdown-item" onClick={async () => { await handleLogout(); handleNavLinkClick(); }}>
                        <i className="fas fa-sign-out-alt me-2"></i>Logout
                      </button>
                    </li>
                  </ul>
                </li>
              ) : (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/register" onClick={handleNavLinkClick}>
                      Register
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/login" onClick={handleNavLinkClick}>
                      Login
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* Flash Messages */}
      <div className="flash-messages mt-5 pt-4 container-fluid">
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
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="ocean-footer py-4 mt-auto text-white bg-primary">
        <div className="container">
          <div className="row">
            <div className="col-5">
              <h5>Quick Links</h5>
              <ul className="list-unstyled">
                <li>
                  <Link to="/" className="text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/library" className="text-white">
                    Library
                  </Link>
                </li>
                <li>
                  <Link to="/marketplace" className="text-white">
                    Marketplace
                  </Link>
                </li>
                <li>
                  <Link to="/freshersguide" className="text-white">
                    Freshers Zone
                  </Link>
                </li>
                <li>
                  <Link to="/shop" className="text-white">Uphaar</Link>
                </li>
                <li>
                  <Link to="/clubs" className="text-white">
                    Clubs & Sports
                  </Link>
                </li>
                <li>
                  <Link to="/freelancer" className="text-white">
                    Campus Freelance
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-7">
              <h5>Connect With Us</h5>
              <ul className="list-unstyled">
                <li><a
                  href="https://www.instagram.com/campora_online"
                  target="_blank"
                  rel="noopener noreferrer">
                  <i className="fab fa-instagram me-3"></i>
                  campora_online</a></li>
                {/* <li><a
                  href="https://www.google.com/maps/place/Malaviya+National+Institute+of+Technology+Jaipur+(MNIT)https://www.google.com/maps/place/Malaviya+National+Institute+of+Technology+Jaipur+(MNIT)/@26.8639724,75.8107776,777m/data=!3m2!1e3!4b1!4m6!3m5!1s0x396db66fe2879c7f:0xdfc843bf9b6f869a!8m2!3d26.8639724!4d75.8107776!16zL20vMDZ3N2Zs"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fas fa-map-marker-alt me-3"></i> MNIT Jaipur,
                  Rajasthan
                </a></li> */}
                <li><a href="mailto:teamcampora@gmail.com">
                  <i className="fas fa-envelope me-3"></i> teamcampora@gmail.com
                </a></li>
                <li><Link to="/aboutus" onClick={handleNavLinkClick}>
                  <i className="fas fa-users me-3"></i>
                  AboutUs</Link></li>

              </ul>
            </div>
          </div>
          <hr className="bg-light" />
          <div className="text-center">
            <p className="mb-0">
              {/* &copy; {new Date().getFullYear()} Campora All rights are reserved. */}
              Campora 2025 | Made with <span style={{ color: 'red' }}>&hearts;</span> by Team Escape
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
