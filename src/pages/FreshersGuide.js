import React from "react";
import { Helmet } from "react-helmet";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faUtensils,
  faBroom,
  faPencilAlt,
  faTshirt,
  faShower,
  faSignInAlt,
  faUpload,
  faBook,
  faGlobeAsia,
  faUniversity,
  faFlag,
  faHandHoldingUsd,
  faListOl,
  faLink,
  faRocket,
  faCode,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

const MNITFreshersGuide = () => {
  React.useEffect(() => {
    // Initialize AOS animation
    if (typeof window !== "undefined") {
      const AOS = require("aos");
      AOS.init();
    }
  }, []);

  return (
    <div className="mnit-freshers-guide">
      <Helmet>
        <title>MNIT Jaipur Freshers Guide</title>
        <link
          rel="stylesheet"
          href="https://unpkg.com/aos@2.3.1/dist/aos.css"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
        />
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css"
          rel="stylesheet"
        />
      </Helmet>

      {/* Hero Section */}
      <section className="hero-section py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6" data-aos="fade-right">
              <h1 className="display-3 fw-bold">
                Welcome Freshers to MNIT Jaipur!
              </h1>
              <p className="lead">
                Your journey to excellence begins here. Get ready to explore,
                learn, and grow in one of India's premier technical
                institutions.
              </p>
            </div>
            <div className="col-lg-6 d-none d-lg-block">
              <div className="hero-image-wrapper">
                <img
                  src="/images/hero-image.jpg"
                  alt="Students"
                  className="img-fluid rounded-3 shadow-lg"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* College Essentials Section */}
      <section className="essentials-section py-5" id="essentials">
        <div className="container">
          <h2 className="text-center mb-5" data-aos="fade-up">
            College Essentials
          </h2>
          <div className="row g-4">
            {/* Hostel Essentials */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up">
              <div className="card h-100">
                <div className="card-body">
                  <FontAwesomeIcon
                    icon={faHome}
                    className="fa-2x mb-3 text-primary"
                  />
                  <h3 className="card-title">Hostel Essentials</h3>
                  <ul className="list-unstyled">
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Bedsheets (2 sets)
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Pillow and Pillowcases
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Blanket/Comforter
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Mattress
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Kitchen Essentials */}
            <div
              className="col-md-6 col-lg-4"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="card h-100">
                <div className="card-body">
                  <FontAwesomeIcon
                    icon={faUtensils}
                    className="fa-2x mb-3 text-primary"
                  />
                  <h3 className="card-title">Kitchen Essentials</h3>
                  <ul className="list-unstyled">
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Water Bottle (Reusable)
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Snacks (Non-perishable)
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Tumbler
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Cleaning Supplies */}
            <div
              className="col-md-6 col-lg-4"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="card h-100">
                <div className="card-body">
                  <FontAwesomeIcon
                    icon={faBroom}
                    className="fa-2x mb-3 text-primary"
                  />
                  <h3 className="card-title">Cleaning Supplies</h3>
                  <ul className="list-unstyled">
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Disinfectant Wipes
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      All-purpose Cleaner
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Trash Bags
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Broom & Dustpan
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Stationery */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up">
              <div className="card h-100">
                <div className="card-body">
                  <FontAwesomeIcon
                    icon={faPencilAlt}
                    className="fa-2x mb-3 text-primary"
                  />
                  <h3 className="card-title">Stationery</h3>
                  <ul className="list-unstyled">
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Notebooks and Pens
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Sticky Notes
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Laptop and Charger
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Study Lamp
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Clothing */}
            <div
              className="col-md-6 col-lg-4"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="card h-100">
                <div className="card-body">
                  <FontAwesomeIcon
                    icon={faTshirt}
                    className="fa-2x mb-3 text-primary"
                  />
                  <h3 className="card-title">Clothing</h3>
                  <ul className="list-unstyled">
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Casual Wear
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Formal Outfit
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Seasonal Clothing
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Footwear Set
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Toiletries */}
            <div
              className="col-md-6 col-lg-4"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="card h-100">
                <div className="card-body">
                  <FontAwesomeIcon
                    icon={faShower}
                    className="fa-2x mb-3 text-primary"
                  />
                  <h3 className="card-title">Toiletries</h3>
                  <ul className="list-unstyled">
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Toothbrush, Toothpaste
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Shampoo, Soap, Face Wash
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Towels (2-3)
                    </li>
                    <li>
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-success me-2"
                      />
                      Deodorant
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seniors Message Section */}
      <section className="seniors-section py-5 bg-light" id="seniors">
        <div className="container">
          <h2 className="text-center mb-5" data-aos="fade-up">
            Learn from Your Seniors
          </h2>
          <div className="row">
            <div className="col-lg-6" data-aos="fade-up">
              <div className="video-container mb-4">
                <div className="ratio ratio-16x9">
                  <iframe
                    width="560"
                    height="315"
                    src="https://www.youtube.com/embed/TvD1KmymGEs?si=Fr2wptVN_na_62Th"
                    title="Senior Message 1"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
                </div>
                <h4 className="mt-3 text-center">First Year Experience</h4>
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
              <div className="video-container mb-4">
                <div className="ratio ratio-16x9">
                  <iframe
                    width="560"
                    height="315"
                    src="https://www.youtube.com/embed/2CnatpIv8qQ?si=u8H3OHy3aKfNQCb9"
                    title="Senior Message 2"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
                </div>
                <h4 className="mt-3 text-center">Hostel Life & Academics</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ERP Guide Section */}
      <section className="erp-section py-5" id="erp">
        <div className="container">
          <h2 className="text-center mb-5" data-aos="fade-up">
            ERP & College Portal Guide
          </h2>
          <div className="row g-4">
            {/* Login Guide */}
            <div className="col-md-6 col-lg-4" data-aos="fade-up">
              <div className="card h-100">
                <div className="card-body">
                  <FontAwesomeIcon
                    icon={faSignInAlt}
                    className="fa-2x mb-3 text-primary"
                  />
                  <h3>Login Guide</h3>
                  <p>
                    Learn how to access your ERP account and change your
                    password.
                  </p>
                  <div className="ratio ratio-16x9 mb-3">
                    <iframe
                      src="https://www.youtube.com/embed/erp-login-video"
                      title="ERP Login Guide"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <a
                    href="erp.mnit.ac.in"
                    className="btn btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Go to ERP
                  </a>
                </div>
              </div>
            </div>

            {/* Document Upload */}
            <div
              className="col-md-6 col-lg-4"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="card h-100">
                <div className="card-body">
                  <FontAwesomeIcon
                    icon={faUpload}
                    className="fa-2x mb-3 text-primary"
                  />
                  <h3>Document Upload</h3>
                  <p>
                    Step-by-step guide for uploading your documents and
                    certificates.
                  </p>
                  <div className="ratio ratio-16x9 mb-3">
                    <iframe
                      src="https://www.youtube.com/embed/erp-docs-video"
                      title="Document Upload Guide"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <a href="/home" className="btn btn-primary">
                    View Guide
                  </a>
                </div>
              </div>
            </div>

            {/* Course Registration */}
            <div
              className="col-md-6 col-lg-4"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="card h-100">
                <div className="card-body">
                  <FontAwesomeIcon
                    icon={faBook}
                    className="fa-2x mb-3 text-primary"
                  />
                  <h3>Course Registration</h3>
                  <p>
                    How to register for courses and check your academic
                    progress.
                  </p>
                  <div className="ratio ratio-16x9 mb-3">
                    <iframe
                      src="https://www.youtube.com/embed/erp-courses-video"
                      title="Course Registration Guide"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <a href="/home" className="btn btn-primary">
                    View Guide
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarships & Financial Aid Section */}
      <section className="scholarships-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold" data-aos="fade-up">
            Scholarships & Financial Aid
          </h2>
          <div className="row g-4">
            {/* Scholarship Video Guide */}
            <div className="col-12 mb-4" data-aos="fade-up">
              <div
                className="card shadow-lg border-0 h-100 scholarship-video-card"
                style={{ borderRadius: "16px" }}
              >
                <div className="card-body text-center px-4 py-5">
                  <h3 className="fw-bold mb-4" style={{ color: "#1565c0" }}>
                    🎓 Scholarship Video Guide
                  </h3>

                  <div className="d-flex justify-content-center mb-4">
                    <div
                      className="ratio ratio-16x9"
                      style={{
                        maxWidth: "720px",
                        width: "100%",
                        borderRadius: "12px",
                        overflow: "hidden",
                      }}
                    >
                      <iframe
                        src="https://www.youtube.com/embed/erp-login-video"
                        title="How to Apply for Scholarships"
                        allowFullScreen
                        style={{ border: "none" }}
                      ></iframe>
                    </div>
                  </div>

                  <p className="text-muted fs-5 mb-0">
                    📽️ Watch this quick guide to understand how scholarships
                    work and get tips to boost your chances of success!
                  </p>
                </div>
              </div>
            </div>

            {/* Scholarships Table */}
            <div className="col-12 mb-4" data-aos="fade-up">
              <h4 className="mb-3" style={{ color: "#1565c0" }}>
                Recommended Scholarships
              </h4>
              <div className="table-responsive rounded shadow-sm">
                <table className="table table-bordered table-striped align-middle bg-white">
                  <thead className="table-primary">
                    <tr>
                      <th>Scholarship</th>
                      <th>Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Bharti Airtel</td>
                      <td>Private</td>
                    </tr>
                    <tr>
                      <td>Reliance Foundation UG</td>
                      <td>Private</td>
                    </tr>
                    <tr>
                      <td>IOC, NTPC, Panasonic</td>
                      <td>Corporate</td>
                    </tr>
                    <tr>
                      <td>Tata / Sitaram Jindal / Concord</td>
                      <td>Private grants</td>
                    </tr>
                    <tr>
                      <td>FFE</td>
                      <td>Non-profit</td>
                    </tr>
                    <tr>
                      <td>AICTE Pragati / Saksham</td>
                      <td>Government</td>
                    </tr>
                    <tr>
                      <td>Inspire (DST)</td>
                      <td>Government</td>
                    </tr>
                    <tr>
                      <td>NSP</td>
                      <td>Government portal</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* Main Portals, Private/State, How-to-Apply, Useful Links as cards, each in col-md-6 col-lg-4, with mb-4 and shadow-sm */}
            <div
              className="col-md-6 col-lg-4 d-flex align-items-stretch"
              data-aos="fade-up"
            >
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <FontAwesomeIcon
                    icon={faGlobeAsia}
                    className="fa-2x mb-3 text-primary"
                  />
                  <h5 className="card-title text-dark">
                    National Scholarship Portal (NSP)
                  </h5>
                  <p className="card-text">
                    Central hub for most government scholarships
                    (SC/ST/OBC/Minority/Merit/EWS). Check eligibility and apply
                    online.
                  </p>
                  <a
                    href="https://scholarships.gov.in/"
                    className="btn btn-primary mt-auto"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Go to NSP
                  </a>
                </div>
              </div>
            </div>
            {/* MNIT Merit Scholarship */}
            <div
              className="col-md-6 col-lg-4 d-flex align-items-stretch"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <FontAwesomeIcon
                    icon={faUniversity}
                    className="fa-2x mb-3 text-warning"
                  />
                  <h5 className="card-title text-dark">
                    MNIT Merit Scholarship
                  </h5>
                  <p className="card-text">
                    Awarded to top-performing students each semester. Covers
                    tuition and/or hostel fees. Check eligibility and apply
                    through MNIT's portal.
                  </p>
                  <a
                    href="https://mnit.ac.in/scholarships"
                    className="btn btn-primary mt-auto"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Learn More
                  </a>
                </div>
              </div>
            </div>
            {/* State Government Scholarships */}
            <div
              className="col-md-6 col-lg-4 d-flex align-items-stretch"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <FontAwesomeIcon
                    icon={faFlag}
                    className="fa-2x mb-3 text-info"
                  />
                  <h5 className="card-title text-dark">
                    State Government Scholarships
                  </h5>
                  <p className="card-text">
                    Many states offer scholarships for their residents (e.g.,
                    Rajasthan, UP, Bihar). Check your state's portal for details
                    and deadlines.
                  </p>
                  <a
                    href="https://scholarships.gov.in/"
                    className="btn btn-primary mt-auto"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    State Portals
                  </a>
                </div>
              </div>
            </div>
            {/* Private Scholarships */}
            <div
              className="col-md-6 col-lg-4 d-flex align-items-stretch"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <FontAwesomeIcon
                    icon={faHandHoldingUsd}
                    className="fa-2x mb-3 text-success"
                  />
                  <h5 className="card-title text-dark">Private Scholarships</h5>
                  <p className="card-text">
                    Find scholarships from private organizations (e.g., Tata,
                    Aditya Birla, Sitaram Jindal, etc.) on trusted portals like
                    Buddy4Study.
                  </p>
                  <a
                    href="https://www.buddy4study.com/scholarships"
                    className="btn btn-primary mt-auto"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Browse Scholarships
                  </a>
                </div>
              </div>
            </div>
            {/* How to Apply Accordion Card */}
            <div
              className="col-md-6 col-lg-4 d-flex align-items-stretch"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <FontAwesomeIcon
                    icon={faListOl}
                    className="fa-2x mb-3 text-secondary"
                  />
                  {/* Show/Hide Guide Button */}
                  <button
                    className="btn btn-outline-primary mb-3"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#howToApplyCollapse"
                    aria-expanded="false"
                    aria-controls="howToApplyCollapse"
                  >
                    Show/Hide Guide
                  </button>
                  <div className="accordion" id="howToApplyAccordion">
                    <div className="accordion-item border-0">
                      <h5
                        className="accordion-header visually-hidden"
                        id="howToApplyHeading"
                      >
                        <button
                          className="accordion-button collapsed fw-bold"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#howToApplyCollapse"
                          aria-expanded="false"
                          aria-controls="howToApplyCollapse"
                          style={{ color: "#1a237e" }}
                        >
                          How to Apply for Scholarships
                        </button>
                      </h5>
                      <div
                        id="howToApplyCollapse"
                        className="accordion-collapse collapse"
                        aria-labelledby="howToApplyHeading"
                        data-bs-parent="#howToApplyAccordion"
                      >
                        <div className="accordion-body">
                          <ol className="mb-3 ps-3">
                            <li>
                              Visit the official portal (e.g.,{" "}
                              <a
                                href="https://scholarships.gov.in/"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                NSP
                              </a>
                              ,{" "}
                              <a
                                href="https://mnit.ac.in/scholarships"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                MNIT
                              </a>
                              , or your state/private portal).
                            </li>
                            <li>
                              Register with your details and verify your
                              email/mobile.
                            </li>
                            <li>
                              Check eligibility and gather required documents
                              (marksheets, income certificate, caste
                              certificate, etc.).
                            </li>
                            <li>
                              Fill out the application form carefully and upload
                              scanned documents.
                            </li>
                            <li>
                              Submit the application and note your
                              application/reference number.
                            </li>
                            <li>
                              Track your application status regularly on the
                              portal.
                            </li>
                          </ol>
                          <div className="alert alert-info p-2">
                            <b>Tip:</b> Always double-check deadlines and keep
                            digital copies of all documents. For detailed FAQs,
                            visit the{" "}
                            <a
                              href="https://scholarships.gov.in/fresh/faqPage"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              NSP FAQ page
                            </a>
                            .
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Useful Portals Card */}
            <div
              className="col-md-6 col-lg-4 d-flex align-items-stretch"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <FontAwesomeIcon
                    icon={faLink}
                    className="fa-2x mb-3 text-primary"
                  />
                  <h5 className="card-title text-dark">Useful Portals</h5>
                  <ul className="mb-3 ps-3">
                    <li>
                      <a
                        href="https://scholarships.gov.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        National Scholarship Portal
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://mnit.ac.in/scholarships"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        MNIT Scholarships
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.buddy4study.com/scholarships"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Buddy4Study
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.digitalgujarat.gov.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Gujarat State Portal
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://scholarship.up.gov.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        UP State Portal
                      </a>
                    </li>
                  </ul>
                  <a
                    href="https://scholarships.gov.in/"
                    className="btn btn-outline-primary mt-auto"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    All Portals
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Communities Section */}
      <section className="communities-section py-5" id="communities">
        <div className="container">
          <h2 className="text-center mb-5" data-aos="fade-up">
            Find Your Tribe – Join Now!
          </h2>
          <div className="row g-4 justify-content-center">
            <div className="col-md-6 col-lg-3" data-aos="fade-up">
              <div className="community-card mx-auto" data-join-link="#">
                <FontAwesomeIcon
                  icon={faRocket}
                  className="fa-3x mb-3 text-primary"
                />
                <h3>Entrepreneurship</h3>
                <p>Connect with startup founders, join pitch events.</p>
                <button className="btn btn-primary">Join WhatsApp</button>
              </div>
            </div>
            <div
              className="col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="community-card mx-auto" data-join-link="#">
                <FontAwesomeIcon
                  icon={faCode}
                  className="fa-3x mb-3 text-primary"
                />
                <h3>Tech Community</h3>
                <p>For coders, developers, and hackathon participants.</p>
                <button className="btn btn-primary">Join WhatsApp</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MNITFreshersGuide;
