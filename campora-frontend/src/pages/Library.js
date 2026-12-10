import React, { useState, useEffect, useRef } from "react";
import departments from "./libraryDepartments"; // or './data/libraryDepartments' if you move the file
import { Helmet } from "react-helmet";

const Library = () => {
  const [selectedDepartment, setSelectedDepartment] = useState("ic");
  const [selectedSemester, setSelectedSemester] = useState(1);
  const [showFloatingCard, setShowFloatingCard] = useState(true);

  // Ref for department-content
  const departmentContentRef = useRef(null);

  useEffect(() => {
    // Auto-show floating card on load
    setShowFloatingCard(true);
  }, []);

  const handleDepartmentChange = (deptId) => {
    setSelectedDepartment(deptId);
    setSelectedSemester(1); // Reset to first semester
    // Scroll to department-content after department is changed
    setTimeout(() => {
      departmentContentRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100); // Delay to ensure render
  };

  const handleSemesterChange = (semester) => {
    setSelectedSemester(semester);
  };

  const getMaxSemesters = (deptId) => {
    if (deptId === "ic") return 2;
    if (deptId === "archi") return 10;
    return 8;
  };

  const currentDepartment = departments[selectedDepartment];
  const currentSubjects = currentDepartment?.subjects[selectedSemester] || [];

  return (
    <div className="library-page">
      <Helmet>
        <title>Library-campora</title>
      </Helmet>
      <div className="navbar-spacer"></div>

      {/* Hero Header */}
      <header className="hero bubble-hero text-white d-flex align-items-center">
        <div className="container text-center">
          <h1 className="fw-bold display-5 mb-3">
            Welcome Future Leaders of MNIT Jaipur!
          </h1>
          <p className="mnit-subtitle mb-2">
            This Academic Library Portal is designed exclusively for MNIT Jaipur
            students.<br/>Access study materials, books, and papers for all departments.
          </p>

        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Department Navigation */}
          <div className="department-nav">
            {Object.entries(departments).map(([deptId, dept]) => (
              <button
                key={deptId}
                className={`dept-btn ${selectedDepartment === deptId ? "active" : ""
                  }`}
                onClick={() => handleDepartmentChange(deptId)}
              >
                <i className={`fas ${dept.icon}`}></i>
                <span>{dept.name}</span>
              </button>
            ))}
          </div>

          {/* Department Content */}
          <div className="department-content" ref={departmentContentRef}>
            <section className="dept-section active">
              {/* Semester Tabs */}
              <div className="semester-tabs">
                {Array.from(
                  { length: getMaxSemesters(selectedDepartment) },
                  (_, i) => i + 1
                ).map((sem) => (
                  <button
                    key={sem}
                    className={`sem-tab ${selectedSemester === sem ? "active" : ""
                      }`}
                    onClick={() => handleSemesterChange(sem)}
                  >
                    Sem {sem}
                  </button>
                ))}
              </div>

              {/* Subject Grid */}
              <div className="subject-grid">
                {currentSubjects.length > 0 ? (
                  currentSubjects.map((subject, index) => (
                    <div key={index} className="subject-card">
                      <h3>{subject.name}</h3>
                      <p className="subject-code">{subject.code}</p>
                      <div className="subject-links">
                        {subject.url && subject.url !== "/notes" ? (
                          <a
                            href={subject.url}
                            className="btn btn-primary"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="fas fa-book"></i> Notes
                          </a>
                        ) : (
                          <button type="button" className="btn btn-secondary" disabled title="Coming soon">
                            <i className="fas fa-book"></i> Notes (Soon)
                          </button>
                        )}
                        {subject.pyq && subject.pyq !== "/notes" && (
                          <a
                            href={subject.pyq}
                            className="btn btn-info"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="fas fa-file-alt"></i> Papers
                          </a>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-content">
                    <i className="fas fa-book-open"></i>
                    <p>No subjects available for this semester</p>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Floating Cloud Card for Assignment Help */}
      {showFloatingCard && (
        <div className="floating-cloud-card" id="floatingCloud">
          <div className="cloud-content">
            <div className="cloud-header">
              <button
                className="cloud-close"
                onClick={() => setShowFloatingCard(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="cloud-body">
              <div className="cloud-icon">
                <i className="fas fa-pen-fancy"></i>
              </div>

              <h3 className="cloud-title">😰 Need Help?</h3>

              <div className="cloud-message">
                <p className="cloud-text">Tired of writing assignments?</p>
                <p className="cloud-text">Get Writing Assistants</p>
              </div>

              <div className="cloud-features">
                <div className="cloud-feature">
                  <i className="fas fa-clock"></i>
                  <span>Quick</span>
                </div>
                <div className="cloud-feature">
                  <i className="fas fa-star"></i>
                  <span>Quality</span>
                </div>
              </div>

              <a href="/freelancer" className="cloud-cta">
                <i className="fas fa-search"></i>
                Find Writers
              </a>
            </div>
          </div>
        </div>
      )}

      {/* CSS and JS includes */}
      <link href="/css/library.css" rel="stylesheet" />
    </div>
  );
};

export default Library;
