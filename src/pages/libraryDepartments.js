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
                { name: 'Problem Solving using C', code: '22CPT103 ', url: "https://drive.google.com/drive/folders/1tuNx5fJSAIJ7dK3LJXN7sX9RzfY2_aGk",pyq:"/notes" },
                { name: 'Discrete Mathematics', code: '22CPT104', url: "/notes",pyq:"/notes" },
            ],
            2: [
                { name: 'Data Structures', code: 'CS201', url: "https://drive.google.com/drive/folders/1tuNx5fJSAIJ7dK3LJXN7sX9RzfY2_aGk",pyq:"/notes" },
                { name: 'Logic System Design', code: 'CS202', url: "/notes",pyq:"/notes" },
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
            ],

            5: [
                { name: 'Compiler Design', code: '22CPT301', url: "/notes" },
                { name: 'Cryptography', code: '22CPT302', url: "/notes" },
                { name: 'Operating System', code: '22CPT303', url: "/notes" },
                { name: 'Software Engineering', code: '22CPT304', url: "/notes" },
                { name: 'Emerging Technologies for CS', code: '22CPT305', url: "/notes" },
            ],

            6: [
                { name: 'Artificial Intelligence', code: '22CPT309', url: "/notes" },
                { name: 'Computer and Network Security', code: '22CPT310', url: "/notes" },
                { name: 'Digital Image Processing', code: '22CPT311', url: "/notes" },
                { name: 'Parallel and Distributed Computing', code: '22CPT312', url: "/notes" },
                { name: 'Smart Grid', code: '22EET313', url: "/notes" },
            ],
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
            ],
            4: [
                { code: "22ECT212", name: "Analog CMOS IC", url: "/notes" },
                { code: "22ECT213", name: "Computer Architecture", url: "/notes" },
                { code: "22ECT214", name: "Digital Communication Systems", url: "/notes" },
                { code: "22ECT215", name: "Digital Signal Processing", url: "/notes" },
                { code: "22ECT216", name: "Microwave Engineering", url: "/notes" },
                { code: "22ECT217", name: "Technical Documentation", url: "/notes" },
                { code: "22ECT218", name: "Control Systems Engineering", url: "/notes" }

            ],
            5: [
                { code: "22ECT301", name: "Antenna & Wave Propagation", url: "/notes" },
                { code: "22ECT302", name: "Digital CMOS IC", url: "/notes" },
                { code: "22ECT303", name: "Embedded Systems", url: "/notes" },
                { code: "22ECT304", name: "Microprocessors", url: "/notes" },
                { code: "22ECT305", name: "VLSI Testing & Testability", url: "/notes" },
                { code: "22ECT801", name: "Universal Human Values & Professional Ethics", url: "/notes" }
            ],
            6: [
                { code: "22BMT302", name: "Management Principles for Engineers", url: "/notes" },
                { code: "22ECT311", name: "Neural Networks & Fuzzy Logic", url: "/notes" },
                { code: "22ECT312", name: "Optical Communication Systems", url: "/notes" },
                { code: "22ECT313", name: "Satellite & Radar Engineering", url: "/notes" },
                { code: "22ECT314", name: "Wireless & 5G Communication", url: "/notes" },
                { code: '22ECT***', name: "Computer & Network Security", url: "/notes" }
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
            ],
            4: [
                { name: 'Dynamics of Machines', code: '22MET251', url: "/notes" },
                { name: 'Heat Transfer', code: '22MET252', url: "/notes" },
                { name: 'I C Engines', code: '22MET253', url: "/notes" },
                { name: 'Operations Planning and Control', code: '22MET254', url: "/notes" },
                { name: 'Science of Machining', code: '22MET255', url: "/notes" },
            ],
            5: [
                { name: 'CAD & CAM', code: '22MET301', url: "/notes" },
                { name: 'Design of Machine Elements', code: '22MET302', url: "/notes" },
                { name: 'Fluid and Turbo Machines', code: '22MET303', url: "/notes" },
                { name: 'Industrial Engineering', code: '22MET304', url: "/notes" },
                { name: 'Operations Research', code: '22MET305', url: "/notes" },
                { name: 'Control System Engineering', code: '22EET341', url: "/notes" },
            ],
            6: [
                { name: 'Advanced Machining & Additive Manufacturing', code: '22MET351', url: "/notes" },
                { name: 'Design of Mechanical Systems', code: '22MET352', url: "/notes" },
                { name: 'Refrigeration and Air Conditioning', code: '22MET353', url: "/notes" },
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
            ],
            3: [
                { name: 'Construction Materials', code: 'CET-201', url: "/notes" },
                { name: 'Fluid Mechanics', code: 'CET-202', url: "/notes" },
                { name: 'Surveying', code: 'CET-203', url: "/notes" },
                { name: 'Mechanics of Solids', code: 'CET-204', url: "/notes" },
                { name: 'Engineering Geology', code: 'CET-205', url: "/notes" },
                { name: 'Mathematics III', code: 'MAT-206', url: "/notes" },
            ],
            4: [
                { name: 'Building Technology', code: 'CET-221', url: "/notes" },
                { name: 'Pipe & Channel Hydraulics', code: 'CET-222', url: "/notes" },
                { name: 'Advanced Surveying', code: 'CET-223', url: "/notes" },
                { name: 'Highway Engineering', code: 'CET-224', url: "/notes" },
                { name: 'Structural Analysis-I', code: 'CET-225', url: "/notes" },
                { name: 'Water Supply Engineering', code: 'CET-226', url: "/notes" },
            ],
            5: [
                { name: 'Sanitary Engineering', code: 'CET-301', url: "/notes" },
                { name: 'Structural Analysis-II', code: 'CET-302', url: "/notes" },
                { name: 'Design of RC Structure', code: 'CET-303', url: "/notes" },
                { name: 'Hydrology', code: 'CET-304', url: "/notes" },
                { name: 'Soil Mechanics', code: 'CET-305', url: "/notes" },
                { name: 'Estimating & Costing', code: 'CET-306', url: "/notes" },
            ],
            6: [
                { name: 'Railway & Airport Engineering', code: 'CET-321', url: "/notes" },
                { name: 'Design of Steel Structures', code: 'CET-322', url: "/notes" },
                { name: 'Design of Foundations & Earth Structures', code: 'CET-323', url: "/notes" },
                { name: 'Design of RC Systems', code: 'CET-324', url: "/notes" },
                { name: 'Design of Masonry Structures', code: 'CET-325', url: "/notes" },
                { name: 'Water Resources Engineering', code: 'CET-326', url: "/notes" },
            ]
        }
    },
    electrical: {
        name: 'Electrical Engineering',
        icon: 'fa-bolt',
        subjects: {
            1: [
                { code: "EE101", name: "Basic Electrical Engineering", url: "/notes" },
                { code: "EE103", name: "Power Generation Sources", url: "/notes" },
            ],
            2: [
                { code: "EE201", name: "Network Theory", url: "/notes" },
                { code: "EE202", name: "Measurements and Actuators", url: "/notes" },
            ],
            3: [
                { code: "EE301", name: "Electrical Machines-I", url: "/notes" },
                { code: "EE302", name: "Integrated Electronics", url: "/notes" },
                { code: "MA301", name: "Advanced Engineering Mathematics", url: "/notes" },
                { code: "EE303", name: "Analysis & Design of Digital Logic Circuits", url: "/notes" },
                { code: "EE304", name: "Network, Systems and Signals", url: "/notes" },
                { code: "CS301", name: "Advanced Programming for Design", url: "/notes" },
            ],
            4: [
                { code: "EE401", name: "Microprocessor and Microcontroller", url: "/notes" },
                { code: "EE402", name: "Electrical Machines-II", url: "/notes" },
                { code: "EE403", name: "Transmission and Distribution Systems", url: "/notes" },
                { code: "EE404", name: "Power Electronics-I", url: "/notes" },
                { code: "EE405", name: "Control System Engineering", url: "/notes" },
            ],
            5: [
                { code: "MG501", name: "Basics of Management", url: "/notes" },
                { code: "EC501", name: "Principles of Communication Engineering", url: "/notes" },
                { code: "EE501", name: "Power System Switchgear and Protection", url: "/notes" },
                { code: "EE502", name: "Modern Control Engineering", url: "/notes" },
                { code: "EE503", name: "Power Electronics-II", url: "/notes" },
            ],
            6: [
                { code: "EE601", name: "Operation and Control of Power Systems", url: "/notes" },
                { code: "EE602", name: "Electric Drives & Control", url: "/notes" },
                { code: "EE603", name: "Digital Signal Processing and Applications", url: "/notes" },
                { code: "EE604", name: "Advanced Power Transmission", url: "/notes" },
                { code: "EE605", name: "Industrial Machine Learning", url: "/notes" },
            ]
        }
    },
    chemical: {
        name: 'Chemical Engineering',
        icon: 'fa-flask',
        subjects: {
            1: [
                { code: "22CHT101", name: "Introduction to Chemical Engineering", url: "https://drive.google.com/drive/folders/1By1zTkRrFDfKvgzeBm0GZ5av-WS_nahE" },
                { code: "22CHT102", name: "Chemical Engineering Thermodynamics-I", url: "https://drive.google.com/drive/folders/1jLzxIYf1-qa-2x4-CprH-uypu4DR6ar6" },
            ],
            2: [
                { code: "22CHT103", name: "Chemical Process Calculaions", url: "https://drive.google.com/drive/folders/1PYUIXQis6eBJx_OfYhqa0s_HRQJtqg1V" },
                { code: "22CHT104", name: "Process Instrumentation", url: "https://drive.google.com/drive/folders/1ImRT9WQ4MLDm13hkg6P86rPk82pvjNY1" },
            ],
            3: [
                { code: "22CHT202", name: "Computer Aided Numerical Methods", url: "/notes" },
                { code: "22CHT204", name: "Fluid Mechanics", url: "/notes" },
                { code: "22CHT205", name: "Mechanical Operations", url: "/notes" },
                { code: "22CHT201", name: "Chemical Engineering Thermodynamics-II", url: "/notes" },
                { code: "22CHT203", name: "Conventional & Alternate Energy Resources", url: "/notes" },
                { code: "22MST241", name: "Fundamentals of Materials Science and Engineering", url: "/notes" }
            ],
            4: [
                { code: "22CHT251", name: "Chemical Reaction Engineering-I", url: "/notes" },
                { code: "22CHT253", name: "Heat Transfer Operations", url: "/notes" },
                { code: "22CHT255", name: "Mass Transfer-I", url: "/notes" },
                { code: "22CHT254", name: "Industrial Pollution Abatement", url: "/notes" },
                { code: "22CHT252", name: "Chemical Technology", url: "/notes" },
                { code: "22RET291", name: "Energy Storage", url: "/notes" }
            ],
            5: [
                { code: "22CHT305", name: "Mass Transfer-II", url: "/notes" },
                { code: "22CHT301", name: "AI & ML in Chemical Engineering", url: "/notes" },
                { code: "22CHT306", name: "Process Dynamics and Control", url: "/notes" },
                { code: "22CHT307", name: "Process Safety and Hazards Management", url: "/notes" },
                { code: "22CHT302", name: "Chemical Reaction Engineering-II", url: "/notes" }
            ],
            6: [
                { code: "22CHT354", name: "Plant Design & Process Economics", url: "/notes" },
                { code: "22CHT358", name: "Transport Phenomena", url: "/notes" },
                { code: "22CHT353", name: "Petroleum Refining and Petrochemicals", url: "/notes" },
                { code: "22CHT356", name: "Process Equipment Design", url: "/notes" },
                { code: "22BMT922", name: "Management Principles for Engineers", url: "/notes" }
            ]
        }
    },
    meta: {
        name: 'Metallurgical and Materials Engineering',
        icon: 'fa-industry',
        subjects: {
            1: [
                { name: 'Introduction to Engineering Materials', code: '22MTT101', url: "/notes" },
                { name: 'Fuels, Furnaces & Refractories ', code: '22MTT102', url: "/notes" },
            ],
            2: [
                { name: 'Introduction to Physical Metallurgy', code: '22MTT103', url: "/notes" },
                { name: 'Minerals Processing', code: '22MTT104', url: "/notes" },
            ],
            3: [
                { name: 'Introduction to Extractive Metallurgy', code: '22MTT201', url: "/notes" },
                { name: 'Introduction to Physical Metallurgy', code: '22MTT202', url: "/notes" },
                { name: 'Thermodynamics of Materials', code: '22MTT203', url: "/notes" },
                { name: 'Introduction to Engineering Materials', code: '22MTT204', url: "/notes" },
                { name: 'Fuels, Furnaces & Refractories', code: '22MTT205', url: "/notes" },
            ],
            4: [
                { name: 'Iron Making', code: '22MTT211', url: "/notes" },
                { name: 'Transport Phenomenon', code: '22MTT212', url: "/notes" },
                { name: 'Introduction to Nano Materials & Technology', code: '22MTT213', url: "/notes" },
                { name: 'Mechanical Behaviour & Testing of Materials', code: '22MTT214', url: "/notes" },
                { name: 'Mineral Processing', code: '22MTT215', url: "/notes" },
            ],
            5: [
                { name: 'Foundry Technology', code: '22MTT301', url: "/notes" },
                { name: 'Particulate Materials', code: '22MTT302', url: "/notes" },
                { name: 'Non Ferrous Extractive Metallurgy', code: '22MTT303', url: "/notes" },
                { name: 'Electrometallurgy & Corrosion', code: '22MTT304', url: "/notes" },
                { name: 'Solid State Phase Transformations', code: '22MTT305', url: "/notes" },
            ],
            6: [
                { name: 'Mechanical Working of Metals', code: '22MTT311', url: "/notes" },
                { name: 'Polymeric & Ceramic Materials', code: '22MTT312', url: "/notes" },
                { name: 'Materials in Industry', code: '22MTT313', url: "/notes" },
                { name: 'Heat Treatment', code: '22MTT314', url: "/notes" },
                { name: 'Steel Making', code: '22MTT315', url: "/notes" },
            ]
        }
    },
    archi: {
        name: 'Architecture',
        icon: 'fa-pencil-ruler',
        subjects: {
            1: [
                { name: 'Environmental Science & Ecology', code: 'CET102', url: "/notes" },
                { name: 'English', code: 'HST110', url: "/notes" },
                { name: 'Mathematics I', code: 'MAT103', url: "/notes" },
                { name: 'Introduction to Architecture and Basic Design', code: 'ART101', url: "/notes" },
                { name: 'Architectural Drawing', code: 'ARP101', url: "/notes" },
                { name: 'Architectural Orientation Techniques I', code: 'ARP105', url: "/notes" },
            ],
            2: [
                { name: 'History of Architecture I', code: 'ART102', url: "/notes" },
                { name: 'Theory of Design', code: 'ART104', url: "/notes" },
                { name: 'Building Construction & Materials I', code: 'ART106', url: "/notes" },
                { name: 'Comp. System and Programming', code: 'CPT110', url: "/notes" },
                { name: 'Architecture Techniques II', code: 'ARP108', url: "/notes" },
                { name: 'Architectural Design I', code: 'ARP110', url: "/notes" }
            ],
            3: [
                { name: 'History of Architecture II', code: 'ART201', url: "/notes" },
                { name: 'Building Science-I (Climatology)', code: 'ART203', url: "/notes" },
                { name: 'Surveying', code: 'CET293', url: "/notes" },
                { name: 'Building Construction & Materials II', code: 'ART205', url: "/notes" },
                { name: 'Architectural Techniques III', code: 'ART207', url: "/notes" },
                { name: 'Comp. Applications for Architects-I', code: 'ART209', url: "/notes" },
                { name: 'Architectural Design II', code: 'ARP211', url: "/notes" }
            ],
            4: [
                { name: 'History of Architecture III', code: 'ART202', url: "/notes" },
                { name: 'Building Services I', code: 'ART204', url: "/notes" },
                { name: 'Architectural Structures I', code: 'CET242', url: "/notes" },
                { name: 'Program Elective-I', code: 'ARPE01', url: "/notes" },
                { name: 'Building Construction & Materials III', code: 'ART206', url: "/notes" },
                { name: 'Comp. Applications for Architects-II', code: 'ART208', url: "/notes" },
                { name: 'Architectural Design III', code: 'ARP210', url: "/notes" },
            ],
            5: [
                { name: 'History of Architecture IV', code: 'ART301', url: "/notes" },
                { name: 'Quantity Survey and Specifications', code: 'ART303', url: "/notes" },
                { name: 'Architectural Structures II', code: 'CET343', url: "/notes" },
                { name: 'Program Elective-II', code: 'ARPE02', url: "/notes" },
                { name: 'Building Construction & Materials IV', code: 'ART305', url: "/notes" },
                { name: 'Program Elective-III', code: 'ARPE03', url: "/notes" },
                { name: 'Architectural Design IV', code: 'ARP309', url: "/notes" },
            ],
            6: [
                { name: 'Building Services II (Electrical)', code: 'ART302', url: "/notes" },
                { name: 'Architectural Structures III', code: 'CET344', url: "/notes" },
                { name: 'Program Elective-IV', code: 'ARPE04', url: "/notes" },
                { name: 'Building Construction & Materials V', code: 'ARP305', url: "/notes" },
                { name: 'Site Planning & Landscape', code: 'ART306', url: "/notes" },
                { name: 'Architectural Design V', code: 'ARP310', url: "/notes" },
            ],
            7: [
                { name: 'Building Science-II (Mechanical)', code: 'ART401', url: "/notes" },
                { name: 'Architectural Structures IV', code: 'CET445', url: "/notes" },
                { name: 'Introduction to Planning', code: 'ART403', url: "/notes" },
                { name: 'Program Elective-V', code: 'ARPE06', url: "/notes" },
                { name: 'Working Drawing', code: 'ARP407', url: "/notes" },
                { name: 'Architectural Design VI', code: 'ARP409', url: "/notes" }
            ],
            8: [
                { name: 'Practical Training', code: 'ARP402', url: "/notes" }
            ],
            9: [
                { name: 'Building Services III (Mechanical)', code: 'ART501', url: "/notes" },
                { name: 'Housing', code: 'ART503', url: "/notes" },
                { name: 'Program Elective-VII', code: 'ARPE07', url: "/notes" },
                { name: 'Thesis Seminar and Group Discussion', code: 'ARS507', url: "/notes" },
                { name: 'Architectural Design VII', code: 'ARP511', url: "/notes" },
            ],
            10: [
                { name: 'Professional Practice', code: 'ARPE08', url: "/notes" },
                { name: 'Thesis', code: 'ARD506', url: "/notes" },
            ]

        }
    },
    aide: {
        name: 'Artificial Intelligence and Data Engineering',
        icon: 'fa-brain',
        subjects: {
            1: [
                { name: 'Discrete Structures', code: '22AIT1xx', url: "https://drive.google.com/drive/folders/1Haqf_i-3lUMPZws6i_pwyQxWQ0RqPKwr" },
                { name: 'Problem Solving with C', code: '22AIT1xx', url: "https://drive.google.com/drive/folders/1Haqf_i-3lUMPZws6i_pwyQxWQ0RqPKwr" },
            ],
            2: [
                { name: 'Data Structures and Algorithms', code: '22AIT1xx', url: "https://drive.google.com/drive/folders/1Haqf_i-3lUMPZws6i_pwyQxWQ0RqPKwr" },
                { name: 'Mathematics for AI', code: '22AIT1xx', url: "https://drive.google.com/drive/folders/1Haqf_i-3lUMPZws6i_pwyQxWQ0RqPKwr" },
            ],
            3: [
                { name: 'Digital Systems and Computer Architecture', code: '22AIT2xx', url: "/notes" },
                { name: 'Algorithm Design', code: '22AIT2xx', url: "/notes" },
                { name: 'Operating System Concepts', code: '22AIT2xx', url: "/notes" },
                { name: 'Foundations of Data Science', code: '22AIT2xx', url: "/notes" },
                { name: 'Automata Theory', code: '22AIT2xx', url: "/notes" },
                { name: 'Social Sciences and Professional Ethics', code: '22HST2xx', url: "/notes" },
            ],
            4: [
                { name: 'Artificial Neural Networks', code: '22AIT2xx', url: "/notes" },
                { name: 'Introduction to Artificial Intelligence', code: '22AIT2xx', url: "/notes" },
                { name: 'Introduction to Compiler Design', code: '22AIT2xx', url: "/notes" },
                { name: 'Data Communication and Networks', code: '22AIT3xx', url: "/notes" },
                { name: 'Database Management Systems', code: '22AIT2xx', url: "/notes" },
                { name: 'Basics of Management', code: '22MMTxx', url: "/notes" },
            ],
            5: [
                { name: 'Image Processing', code: '22AIT3xx', url: "/notes" },
                { name: 'Principles of Machine Learning', code: '22AIT2xx', url: "/notes" },
                { name: 'Big Data Analytics', code: '22AIT3xx', url: "/notes" },
                { name: 'Information Retrieval', code: '22AIT2xx', url: "/notes" },
                { name: 'Data Mining and Warehousing', code: '22AIT3xx', url: "/notes" },
            ],
            6: [
                { name: 'Deep Learning', code: '22AIT3xx', url: "/notes" },
                { name: 'Natural Language Processing', code: '22AIT3xx', url: "/notes" },
                { name: 'High Performance Computing', code: '22AIT3xx', url: "/notes" },
                { name: 'Information Security', code: '22AIT3xx', url: "/notes" },
                { name: 'Wireless and 5G Communication', code: '22ECxxx', url: "/notes" },
            ]
        }
    },
};

export default departments;