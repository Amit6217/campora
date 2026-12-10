import React, { useEffect, useRef } from 'react';
import { Helmet } from "react-helmet";

const Clubs = () => {
  const culturalSliderRef = useRef(null);
  const technicalSliderRef = useRef(null);
  const sportsSliderRef = useRef(null);

  useEffect(() => {
    // Typing animation effect
    const words = ["Cultural Clubs", "Sports Team", "Technical Clubs", "Cultural Events"];
    let i = 0;
    let timer;

    function typingEffect() {
      const typingElement = document.querySelector('.typing');
      if (typingElement) {
        const currentWord = words[i];
        let j = 0;

        function type() {
          if (j < currentWord.length) {
            typingElement.innerHTML += currentWord.charAt(j);
            j++;
            setTimeout(type, 150);
          } else {
            setTimeout(() => {
              typingElement.innerHTML = '';
              i = (i + 1) % words.length;
              setTimeout(typingEffect, 250);
            }, 2000);
          }
        }
        type();
      }
    }

    // Start typing animation
    timer = setTimeout(typingEffect, 1000);

    return () => clearTimeout(timer);
  }, []);

  const scrollSlider = (sliderRef, direction) => {
    if (sliderRef.current) {
      const scrollAmount = 310;
      sliderRef.current.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const culturalClubs = [
    {
      icon: "fas fa-theater-masks",
      title: "Level X (Dance Club)",
      description: "Perform and learn various dance styles, showcasing talent at national-level events. Jazz to contemporary, explore different variations.",
      whatsapp: "https://chat.whatsapp.com/HveZJbSjVy00d9AmAwwIzo"
    },
    {
      icon: "fas fa-microphone",
      title: "DIL(Drama Club)",
      description: "Express yourself through theatrical performances, script writing, and stage productions. Participate in inter-college drama competitions.",
      whatsapp: "https://chat.whatsapp.com/J3zG2J9l6lnFYjoAXoUqAe"
    },
    {
      icon: "fas fa-feather-alt",
      title: "Poetry Club",
      description: "Unleash your creativity with words. Share your verses, explore different forms of poetry, and participate in poetry recitals and open-mic events.",
      whatsapp: "https://chat.whatsapp.com/ES2raVp2hzWIDandFTkq1G"
    },
    {
      icon: "fas fa-comments",
      title: "Debating Club",
      description: "Sharpen your public speaking and critical thinking skills through discussions, extempore, and debates, empowering students with confidence and broad knowledge.",
      whatsapp: "https://chat.whatsapp.com/C2Ygx82h8SUDxfvVClz75J"
    },
    {
      icon: "fas fa-theater-masks",
      title: "MC² (Dance Club)",
      description: "Perform and learn various dance styles, showcasing talent at national-level events. Jazz to contemporary, explore different variations.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-lightbulb",
      title: "The Mavericks MNIT",
      description: "Raises awareness of global events through surveys, TEDx, webinars, journalism, and placement presentations. Strives to make students more informed and aware.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-camera",
      title: "Photography Club",
      description: "Encourages creative photography through competitions, exhibitions, and documentation of campus events. Develops critical thinking and unique visual perspectives.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-users",
      title: "Think India",
      description: "Organises debates, talks, social service activities, and flagship conferences. Promotes awareness on national and international issues while encouraging student participation.",
      whatsapp: "#"
    }, {
      icon: "fas fa-hands-helping",
      title: "NSS (National Service Scheme)",
      description: "Focuses on community service and social development through volunteering, education initiatives, food distribution, empowerment activities, and Swachh Bharat campaigns.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-music",
      title: "Classical Music and Dance Club",
      description: "Explore Indian classical traditions through tabla, harmonium, and classical dance forms. Promotes classical singing, instrumentals, and dance via events including Spic Macay performances.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-paint-brush",
      title: "Creative Arts Club",
      description: "Dedicated to fine arts in traditional and digital forms. Organises exhibitions, sketching, freehand drawing, workshops, and competitions to promote artistic expression.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-book",
      title: "English Language Activities Club",
      description: "Showcase creativity through book reviews, MUNs, storytelling, creative writing, and other literature-based activities to rediscover and enhance literary skills.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-newspaper",
      title: "English Press Club",
      description: "Manages the institute’s official newsletter, newspaper, and blog covering campus events. Organises report writing, editorial competitions, and fosters journalism skills.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-video",
      title: "Film Making Club",
      description: "Teaches film-making principles and covers events with sponsor videos, animations, and after-movies. Encourages creative storytelling and visualisation.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-language",
      title: "Hindi Language Activities Club",
      description: "Promotes Hindi literature and culture through festivals, book reviews, and events showcasing the origins and development of the Hindi language.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-newspaper",
      title: "Hindi Press Club",
      description: "Publishes Hindi newsletter, newspaper, and blogs covering campus events. Organises competitions in report and editorial writing, fostering journalism in Hindi.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-guitar",
      title: "Music Club",
      description: "Provides a platform for singing and playing instruments, excluding Indian classical. Encourages students to explore and perform in various genres of music.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-hiking",
      title: "Travel and Heritage Visit Club",
      description: "Encourages exploration through hiking, cycling tours, trips, and heritage documentation. Promotes travel as a way to learn culture, history, and architecture.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-vote-yea",
      title: "Electoral Literacy Club",
      description: "Engages students in fun, interactive activities to understand electoral rights and voting processes. Supported by the Election Commission of India to strengthen democratic participation.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-question-circle",
      title: "Quiz Club MNIT",
      description: "Organises quizzes across science, technology, politics, literature, and more. Helps students evaluate their knowledge and sharpen awareness on diverse topics.",
      whatsapp: "#"
    }
  ];

  const technicalClubs = [
    {
      icon: "fas fa-lightbulb",
      title: "E-Cell",
      description: "Ignite your startup journey! Learn innovation, leadership, and business development. Participate in idea-pitching sessions, mentorship programs, and networking with industry leaders.",
      whatsapp: "https://chat.whatsapp.com/LJ3NdvaKbVjKURcRYBATpG"
    },
    {
      icon: "fas fa-code",
      title: "Console ",
      description: "Sharpen your coding skills and explore cutting-edge technologies. Participate in hackathons, coding contests, technical workshops, and collaborative projects to build real-world solutions.",
      whatsapp: "https://chat.whatsapp.com/BcImtFs5Yez1J4LHOQ4drT"
    },

    {
      icon: "fas fa-lightbulb",
      title: "ED-Cell",
      description: "Ignite your startup journey! Learn innovation, leadership, and business development. Participate in idea-pitching sessions, mentorship programs, and networking with industry leaders.",
      whatsapp: "https://chat.whatsapp.com/CpOt9XZSpbpIGFlbeNTgXl"
    },
    {
      icon: "fas fa-shield-alt",
      title: "Infosec Club",
      description: "A community of ethical hackers and security enthusiasts. Members learn through workshops, tasks, and competitions such as Microsoft BTS and Deloitte CCTC.",
      whatsapp: "https://chat.whatsapp.com/KbfRL4r05WpB4rqbMfxkbN"
    },
    {
      icon: "fas fa-database",
      title: "Data Science Club",
      description: "Increase campus awareness of data science. Focuses on data mining, predictive modelling, big data, data visualisation, blockchain, machine learning, and AI through lectures, workshops, competitions, and hands-on practice.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-laptop-code",
      title: "Computer Science Club",
      description: "Instills an applied computer science culture by combining coding for out-of-the-box solutions. Activities include workshops, lectures, hackathons, CTFs, app and game development, and supporting institute initiatives.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-robot",
      title: "Robotics Club",
      description: "Provides a platform to explore robotics through machine building, teamwork, and competitions. Offers workshops, technical projects, and opportunities to build robots for education, fun, and international contests.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-plane",
      title: "Aeromodelling Club",
      description: "For aviation enthusiasts blending engineering and creativity. Members design flying systems, participate in interdisciplinary projects, and engage in lectures, workshops, and competitions.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-star",
      title: "Astronomy Club",
      description: "Sparks interest in astronomy and space research. Activities include lectures, telescope observations, astrophotography, rocket building, live streams of celestial events, and competitive events.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-chart-line",
      title: "Economics and Finances Club",
      description: "Promotes financial literacy and awareness through seminars, talk shows, competitions, and market analysis. Focuses on investing, capital markets, corporate finance, and trading ideas.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-book-open",
      title: "Technical Communication House",
      description: "Encourages professional development in technical communication through workshops, training sessions, speakers, and publishing a science & technology journal for the student body.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-lightbulb",
      title: "Tinkering Lab",
      description: "Transforms innovative ideas into engineering solutions. Focus areas include clean energy, water conservation, smart mobility, and sustainability. Provides a platform for experimentation and innovation.",
      whatsapp: "#"
    },
    {
      icon: "fas fa-briefcase",
      title: "Consultancy Club",
      description: "A student-run consulting group offering practical consulting experience and case study workshops. Supports local businesses and prepares students for careers in consulting.",
      whatsapp: "#"
    }
  ];

  const sportsClubs = [
    {
      icon: "fas fa-basketball-ball",
      title: "Basketball",
      description: "Join the MNIT Basketball Club for regular practice, tournaments, and inter-college competitions. All skill levels welcome!",
      whatsapp: "#"
    },
    {
      icon: "fas fa-football-ball",
      title: "Football",
      description: "Join the MNIT Football Club for regular practice, tournaments, and inter-college competitions. All skill levels welcome!",
      whatsapp: "#"
    },
    {
      icon: "fas fa-volleyball-ball",
      title: "Volleyball",
      description: "Join the MNIT Volleyball Club for regular practice, tournaments, and inter-college competitions. All skill levels welcome!",
      whatsapp: "#"
    },
    {
      icon: "fas fa-table-tennis-paddle-ball",
      title: "Table Tennis",
      description: "Join the MNIT Table Tennis Club for regular practice, tournaments, and inter-college competitions. All skill levels welcome!",
      whatsapp: "#"
    },
    {
      icon: "fas fa-running",
      title: "Athletics",
      description: "Track and field events, marathons, and fitness training. Represent MNIT in various athletic competitions.",
      whatsapp: "#"
    }
  ];

  const ClubCard = ({ club }) => (
    <div className="card h-100 border-0 shadow-sm rounded-4 flex-shrink-0 club-card-scroll">
      <div className="card-body">
        <div className="icon-circle mb-3 bg-info bg-opacity-10 d-flex align-items-center justify-content-center">
          <i className={`${club.icon} fa-2x text-info`}></i>
        </div>
        <h5 className="card-title fw-bold">{club.title}</h5>
        <p className="card-text">{club.description}</p>
        {club.whatsapp && club.whatsapp !== "#" ? (
          <a href={club.whatsapp} className="btn btn-info text-white w-100" target="_blank" rel="noopener noreferrer">
            Join WhatsApp
          </a>
        ) : (
          <button type="button" className="btn btn-secondary w-100" disabled>
            Link Coming Soon
          </button>
        )}
      </div>
    </div>
  );

  const SliderSection = ({ title, icon, description, clubs, sliderRef, sliderId }) => (
    <section className="clubs-section py-5">
      <div className="container">
        <h2 className="section-title text-center mb-4">
          <i className={`${icon} me-2 text-info`}></i> {title}
        </h2>
        <p className="text-center mb-5 text-secondary">{description}</p>
        <div className="slider-wrapper position-relative">
          <button
            className="slider-arrow left-arrow btn btn-light position-absolute top-50 start-0 translate-middle-y"
            onClick={() => scrollSlider(sliderRef, -1)}
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <div className="slider d-flex overflow-auto" ref={sliderRef}>
            {clubs.map((club, index) => (
              <ClubCard key={index} club={club} />
            ))}
          </div>
          <button
            className="slider-arrow right-arrow btn btn-light position-absolute top-50 end-0 translate-middle-y"
            onClick={() => scrollSlider(sliderRef, 1)}
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </section>
  );

  return (
    <div className="clubs-page">
      <Helmet>
        <title>Clubs & sports-campora</title>
      </Helmet>
      <div className="navbar-spacer"></div>

      {/* Hero Section */}
      <section className="home" id="home">
        <div className="max-width">
          <div className="home-content">
            <div className="text-1">Welcome to</div>
            <div className="text-2">MNIT JAIPUR</div>
            <div className="text-3">Become member of <span className="typing"></span></div>
          </div>
        </div>
      </section>

      {/* Cultural Clubs Section */}
      <SliderSection
        title="Cultural Clubs"
        icon="fas fa-theater-masks"
        description="Explore your talents, build leadership, and promote teamwork through MNIT's vibrant cultural clubs. Top entries are showcased at the annual fest, Blitzschlag."
        clubs={culturalClubs}
        sliderRef={culturalSliderRef}
        sliderId="culturalClubsSlider"
      />

      {/* About Cultural Clubs (Secretaries) */}
      {/* <section className="about-section py-5">
        <div className="container">
          <h3 className="section-title text-center mb-4">
            <i className="fas fa-user-friends me-2 text-info"></i> Meet the Cultural Club Secretaries
          </h3>
          <div className="row g-4 justify-content-center">
            <div className="col-md-6 col-lg-4">
              <div className="card flex-row align-items-center shadow-sm border-0 rounded-4 p-2">
                <img src="/images/user.jpg" alt="General Secretary Name 1" className="rounded-circle me-3 secretary-img" />
                <div>
                  <h6 className="fw-bold mb-1">Name 1</h6>
                  <p className="mb-1 small">Gen Sec, Cultural Club</p>
                  <p className="mb-2 small text-secondary">Hello! I'm Name 1, the Gen Sec of the Cultural Club. Join us to explore creativity and be part of our vibrant community!</p>
                  <a href="https://instagram.com/your_instagram_id" target="_blank" rel="noopener noreferrer" className="text-info">
                    <i className="fab fa-instagram fa-lg"></i>
                  </a>
                </div>
              </div>
            </div>
\          </div>
        </div>
      </section> */}

      {/* Technical Clubs Section */}
      <SliderSection
        title="Technical Clubs"
        icon="fas fa-microchip"
        description="Showcase your talent, lead, and innovate through MNIT's technical clubs. Participate in SPHINX—our annual techno-management fest."
        clubs={technicalClubs}
        sliderRef={technicalSliderRef}
        sliderId="technicalClubsSlider"
      />

      {/* About Technical Clubs (Secretaries) */}
      {/* <section className="about-section py-5">
        <div className="container">
          <h3 className="section-title text-center mb-4">
            <i className="fas fa-user-friends me-2 text-info"></i> Meet the Technical Club Secretaries
          </h3>
          <div className="row g-4 justify-content-center">
            <div className="col-md-6 col-lg-4">
              <div className="card flex-row align-items-center shadow-sm border-0 rounded-4 p-2">
                <img src="/images/user.jpg" alt="General Secretary Name 1" className="rounded-circle me-3 secretary-img" />
                <div>
                  <h6 className="fw-bold mb-1">Name 1</h6>
                  <p className="mb-1 small">Gen Sec, Technical Club</p>
                  <p className="mb-2 small text-secondary">Hello! I'm Name 1, the Gen Sec of the Technical Club. Join us to explore technology and be part of our innovative community!</p>
                  <a href="https://instagram.com/your_instagram_id" target="_blank" rel="noopener noreferrer" className="text-info">
                    <i className="fab fa-instagram fa-lg"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Sports Clubs Section */}
      <SliderSection
        title="Sports"
        icon="fas fa-futbol"
        description="Stay active and competitive! Join MNIT's sports clubs and teams for a healthy, energetic campus life."
        clubs={sportsClubs}
        sliderRef={sportsSliderRef}
        sliderId="sportsClubsSlider"
      />

      {/* CSS includes */}
      <link rel="stylesheet" href="/css/clubs.css" />
    </div>
  );
};

export default Clubs;
