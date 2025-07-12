import React, { useState, useEffect } from 'react';

// Department data
const departments = {
  ic: {
    name: 'Institute Core',
    icon: 'fa-book-open',
    subjects: {
      1: [
        { name: 'Engineering Chemistry ', code: '22CYT101 ', url: "https://drive.google.com/drive/folders/1-WNGAxDUx4e-2VV22jyjlTAbo2CyYTWd", pyq: "https://drive.google.com/drive/folders/12_feozq_jpBtUnDOqsROe8tJ5lq3uhwW" },
        { name: 'Mathematics I ', code: '22MAT101', url: "https://drive.google.com/drive/folders/1pHWcwCTBUy-WHvWQqZYuYFAwQ5XdPCM2", pyq: "https://drive.google.com/drive/folders/12_feozq_jpBtUnDOqsROe8tJ5lq3uhwW" },
        { name: 'Basics of Electrical Eng.', code: '22EET107', url: "https://drive.google.com/drive/folders/1bmJjDeBUvUj1j5srjbda8OjilaqE6LnU", pyq: "https://drive.google.com/drive/folders/12_feozq_jpBtUnDOqsROe8tJ5lq3uhwW" },
        { name: 'Basics of Electronics Eng', code: '22ECT102', url: "https://drive.google.com/drive/folders/18bSsbJFvGHAxcalIWSdQtqxJnw6nTBBO", pyq: "https://drive.google.com/drive/folders/12_feozq_jpBtUnDOqsROe8tJ5lq3uhwW" },
        { name: 'Programming with Python ', code: '22CST101', url: "https://drive.google.com/drive/folders/1m1kiNq1Mn_4iQyBVnc_AMggnDJEjH4dV", pyq: "https://drive.google.com/drive/folders/12_feozq_jpBtUnDOqsROe8tJ5lq3uhwW" },
        { name: 'Environmental Science ', code: '22CET102', url: "https://drive.google.com/drive/folders/1pb7oWHSDN7grH5MaIWJkS-GVtMrixYAM", pyq: "https://drive.google.com/drive/folders/12_feozq_jpBtUnDOqsROe8tJ5lq3uhwW" },
      ],
      2: [
        { name: 'Mathematics II ', code: '22MAT102', url: "https://drive.google.com/drive/folders/1ifj6Okuk785yl45lwkRd2fi30J4s7rmk", pyq: "https://drive.google.com/drive/folders/1TvZTqni0t1CUUvjAHHng3mpm6T9ae2vF" },
        { name: 'Modern Physics', code: '22PHT102', url: "https://drive.google.com/drive/folders/177jLqIos8w1HJGrbFlxTUb-y8SmY_FKD", pyq: "https://drive.google.com/drive/folders/1TvZTqni0t1CUUvjAHHng3mpm6T9ae2vF" },
        { name: 'Classical Physics', code: '22PHT101', url: "https://drive.google.com/drive/folders/17WS_dlb69gGpC13bmmqmV4bT0qABUsyA", pyq: "https://drive.google.com/drive/folders/1TvZTqni0t1CUUvjAHHng3mpm6T9ae2vF" },
        { name: 'Engineering Drawing and Sketching', code: '22CET112', url: "/notes", pyq: "https://drive.google.com/drive/folders/1TvZTqni0t1CUUvjAHHng3mpm6T9ae2vF" },
        { name: 'Introduction to Mechanical Systems', code: '22MET101', url: "https://drive.google.com/drive/folders/1hBjqnkfCEMCmLOsYwHRRM7JgR0EwpzWl", pyq: "https://drive.google.com/drive/folders/1TvZTqni0t1CUUvjAHHng3mpm6T9ae2vF" },
        { name: 'Basic Economics', code: '22HST101', url: "https://drive.google.com/drive/folders/18COdMvS057HB_7jHu20eHG7y-EgTiDnV" },
        { name: 'English Communication Skills ', code: '22HST106', url: "https://drive.google.com/drive/folders/15AGqmtsvVjAR7bP6RyvBHarv94HD5Ml7", pyq: "https://drive.google.com/drive/folders/1TvZTqni0t1CUUvjAHHng3mpm6T9ae2vF" }
      ],
    }
  },
  cse: {
    name: 'Computer Science and Engineering',
    icon: 'fa-laptop-code',
    subjects: {
      1: [
        { name: 'Problem Solving using C', code: '22CPT103 ', url: "https://drive.google.com/drive/folders/1tuNx5fJSAIJ7dK3LJXN7sX9RzfY2_aGk", pyq: "/notes" },
        { name: 'Discrete Mathematics', code: '22CPT104', url: "/notes", pyq: "/notes" },
      ],
      2: [
        { name: 'Data Structures', code: 'CS201', url: "https://drive.google.com/drive/folders/1tuNx5fJSAIJ7dK3LJXN7sX9RzfY2_aGk", pyq: "/notes" },
        { name: 'Logic System Design', code: 'CS202', url: "/notes", pyq: "/notes" },
      ],
      3: [
        { name: 'Data Communications', code: '22CPT201', url: "/notes" },
        { name: 'Design and Analysis of Algorithms', code: '22CPT202', url: "/notes" },
        { name: 'Digital Circuits and Microprocessors', code: '22CPT203', url: "/notes" },
        { name: 'Foundation of Learning', code: '22CPT204', url: "/notes" },
        { name: 'Object Oriented Analysis and Design', code: '22CPT205', url: "/notes" },
        { name: 'Technical Writing', code: '22CPT206', url: "/notes" },
        { name: 'Social Sciences and Professional Ethics', code: '22HST241', url: "/notes" },
      ],
      4: [
        { name: 'Computer Networks', code: '22CPT211', url: "/notes" },
        { name: 'Computer Organization and Architecture', code: '22CPT212', url: "/notes" },
        { name: 'Theory of Computation', code: '22CPT215', url: "/notes" },
        { name: 'Database Information Systems', code: '22CPT213', url: "/notes" },
        { name: 'Machine Learning', code: '22CPT214', url: "/notes" },
        { name: 'Basics of Managements', code: '22BMT201', url: "/notes" },
      ]
    }
  },
  ece: {
    name: 'Electronics and Communication Engineering',
    icon: 'fa-microchip',
    subjects: {
      1: [
        { name: 'Electronic Measurement and Instrumentation', code: '22EC101', url: "/notes" },
        { name: 'Circuits and Networks', code: '22EC102', url: "/notes" },
      ],
      2: [
        { name: 'Electronic Devices and Circuits', code: '22EC103', url: "/notes" },
        { name: 'Signals & Systems', code: '22ECT104', url: "/notes" },
      ],
      3: [
        { code: "22ECT201", name: "Analog Communication", url: "/notes" },
        { code: "22ECT202", name: "Data Structures & Algorithms", url: "/notes" },
        { code: "22ECT203", name: "Digital Logic Design", url: "/notes" },
        { code: "22ECT204", name: "Electro-magnetic Field Theory", url: "/notes" },
        { code: "22ECT205", name: "Linear Integrated Circuits", url: "/notes" },
        { code: "22ECT206", name: "Operating System Concepts", url: "/notes" }
      ]
    }
  },
  mech: {
    name: 'Mechanical Engineering',
    icon: 'fa-cogs',
    subjects: {
      1: [
        { name: 'Applied Probability and Statistics', code: '22MET103 ', url: "/notes" },
        { name: 'Casting, Welding and Forming', code: '22MET104', url: "/notes" },
      ],
      2: [
        { name: 'Engineering Thermodynamics', code: '22MET106', url: "/notes" },
        { name: 'Engineering Mechanics ', code: '22MET107', url: "/notes" },
      ],
      3: [
        { name: 'Fluid Mechanics', code: '22MET201', url: "/notes" },
        { name: 'Kinematics of Machines', code: '22MET202', url: "/notes" },
        { name: 'Materials Science and Engineering', code: '22MET203', url: "/notes" },
        { name: 'Mechanical Measurements and Metrology', code: '22MET204', url: "/notes" },
        { name: 'Solid Mechanics', code: '22MET205', url: "/notes" },
        { name: 'Basics of Management', code: '22BMT921', url: "/notes" },
        { name: 'Computer-Aided Machine Drawing', code: '22MEP206', url: "/notes" },
      ]
    }
  },
  civil: {
    name: 'Civil Engineering',
    icon: 'fa-building',
    subjects: {
      1: [
        { name: 'Surveying', code: '22CEP104', url: "/notes" },
      ],
      2: [
        { name: 'Mechanics of Solids', code: '22CET106', url: "/notes" },
        { name: 'Engineering Geology', code: '22CET107', url: "/notes" },
      ]
    }
  },
  electrical: {
    name: 'Electrical Engineering',
    icon: 'fa-bolt',
    subjects: {
      1: [
        { name: 'Basic Electrical Engineering', code: '22EET101', url: "/notes" },
        { name: 'Circuit Theory', code: '22EET102', url: "/notes" },
      ],
      2: [
        { name: 'Electronic Devices', code: '22EET103', url: "/notes" },
        { name: 'Digital Logic Design', code: '22EET104', url: "/notes" },
      ]
    }
  },
  chemical: {
    name: 'Chemical Engineering',
    icon: 'fa-flask',
    subjects: {
      1: [
        { name: 'Chemical Process Principles', code: '22CHT101', url: "/notes" },
        { name: 'Process Calculations', code: '22CHT102', url: "/notes" },
      ],
      2: [
        { name: 'Thermodynamics', code: '22CHT103', url: "/notes" },
        { name: 'Fluid Mechanics', code: '22CHT104', url: "/notes" },
      ]
    }
  },
  meta: {
    name: 'Metallurgical & Materials Engineering',
    icon: 'fa-industry',
    subjects: {
      1: [
        { name: 'Materials Science', code: '22MMT101', url: "/notes" },
        { name: 'Physical Metallurgy', code: '22MMT102', url: "/notes" },
      ],
      2: [
        { name: 'Thermodynamics of Materials', code: '22MMT103', url: "/notes" },
        { name: 'Phase Diagrams', code: '22MMT104', url: "/notes" },
      ]
    }
  },
  aide: {
    name: 'AI & Data Science',
    icon: 'fa-brain',
    subjects: {
      1: [
        { name: 'Introduction to AI', code: '22AIT101', url: "/notes" },
        { name: 'Data Structures', code: '22AIT102', url: "/notes" },
      ],
      2: [
        { name: 'Machine Learning', code: '22AIT103', url: "/notes" },
        { name: 'Statistics', code: '22AIT104', url: "/notes" },
      ]
    }
  },
  archi: {
    name: 'Architecture',
    icon: 'fa-pencil-ruler',
    subjects: {
      1: [
        { name: 'Architectural Design', code: '22ART101', url: "/notes" },
        { name: 'Building Construction', code: '22ART102', url: "/notes" },
      ],
      2: [
        { name: 'History of Architecture', code: '22ART103', url: "/notes" },
        { name: 'Structural Systems', code: '22ART104', url: "/notes" },
      ]
    }
  }
};

const Library = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('ic');
  const [selectedSemester, setSelectedSemester] = useState(1);
  const [showFloatingCard, setShowFloatingCard] = useState(true);

  useEffect(() => {
    // Auto-show floating card on load
    setShowFloatingCard(true);
  }, []);

  const handleDepartmentChange = (deptId) => {
    setSelectedDepartment(deptId);
    setSelectedSemester(1); // Reset to first semester
  };

  const handleSemesterChange = (semester) => {
    setSelectedSemester(semester);
  };

  const getMaxSemesters = (deptId) => {
    if (deptId === 'ic') return 2;
    if (deptId === 'archi') return 10;
    return 8;
  };

  const currentDepartment = departments[selectedDepartment];
  const currentSubjects = currentDepartment?.subjects[selectedSemester] || [];

  return (
    <div className="library-page">
      <div className="navbar-spacer"></div>
      
      {/* Hero Header */}
      <header className="hero">
        <div className="container">
          <h1>Welcome Future Leaders of MNIT Jaipur!</h1>
          <p className="mnit-subtitle">This Academic Library Portal is designed exclusively for MNIT Jaipur students.</p>
          <p>Access study materials, books, and papers for all departments</p>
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
                className={`dept-btn ${selectedDepartment === deptId ? 'active' : ''}`}
                onClick={() => handleDepartmentChange(deptId)}
              >
                <i className={`fas ${dept.icon}`}></i>
                <span>{dept.name}</span>
              </button>
            ))}
          </div>

          {/* Department Content */}
          <div className="department-content">
            <section className="dept-section active">
              {/* Semester Tabs */}
              <div className="semester-tabs">
                {Array.from({ length: getMaxSemesters(selectedDepartment) }, (_, i) => i + 1).map((sem) => (
                  <button
                    key={sem}
                    className={`sem-tab ${selectedSemester === sem ? 'active' : ''}`}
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
                        <a href={subject.url} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                          <i className="fas fa-book"></i> Notes
                        </a>
                        {subject.pyq && (
                          <a href={subject.pyq} className="btn btn-info" target="_blank" rel="noopener noreferrer">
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
              <button className="cloud-close" onClick={() => setShowFloatingCard(false)}>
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
                <p className="cloud-text">Get expert writers!</p>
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
