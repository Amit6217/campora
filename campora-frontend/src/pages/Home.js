import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

const Home = () => {
  useEffect(() => {
    // Initialize any animations or effects that were in the original JS
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all location cards
    document.querySelectorAll('.location-card').forEach(card => {
      observer.observe(card);
    });

    // Parallax effect
    const handleScroll = () => {
      const hero = document.querySelector('.hero-section');
      if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const locations = [
    {
      name: "Hathni Kund",
      image: "/images/Hathani-Kund-Track-Jaipur.jpg",
      description: "A serene natural pond and seasonal waterfall set in the Aravalli hills near Nahargarh, popular for its monsoon trek and lush greenery.",
      distance: "14 km from MNIT",
      mapUrl: "https://www.google.com/maps/dir/26.8634705,75.81852/XR5F%2B9CF+Hathni+Kund,+Jaipur,+Rajasthan/@26.914829,75.7455176,24850m/data=!3m2!1e3!4b1!4m9!4m8!1m1!4e1!1m5!1m1!1s0x396db12665860f59:0xe92ce9f04135d90f!2m2!1d75.8235524!2d26.95844"
    },
    {
      name: "Kedarnath",
      image: "/images/kearnath.jpg",
      description: "A hidden gem trek in the Aravalli hills of Jagatpura leading to a quaint Shiva temple atop a hill—easy, scenic, and spiritual.",
      distance: "9 km from MNIT",
      mapUrl: "https://www.google.com/maps/dir/26.8632064,75.8153216/VVG9%2B8PX+Kedarnath+Shiv+Mandir+(Kho+Nagoriyan),+Kho+Nagoriyan,+Jaipur,+Rajasthan/@26.8501755,75.7926923,12432m/data=!3m2!1e3!4b1!4m9!4m8!1m1!4e1!1m5!1m1!1s0x396db64ced993bcd:0xac091d4fb4d0f7ea!2m2!1d75.8513148!2d26.8626374"
    },
    {
      name: "Kishan Bagh",
      image: "/images/kishan_bhag.jpg",
      description: "Jaipur’s first restored desert ecosystem park at the foothills of Nahargarh Fort, showcasing native dunes, indigenous flora-fauna, and sustainable design.",
      distance: "14 km from MNIT",
      mapUrl: "https://www.google.com/maps/place/Kishan+Bagh,+Naya+Khera,+Vidyadhar+Nagar,+Jaipur,+Rajasthan+302039/@26.9515055,75.7792567,776m/data=!3m2!1e3!4b1!4m6!3m5!1s0x396db3b838de2c6d:0x9bb2b81886733970!8m2!3d26.9515836!4d75.7818424!16s%2Fg%2F1ydp8q073"
    },
    {
      name: "Toran Dwar",
      image: "/images/toran dwar.webp",
      description: "A grand gateway at Jawahar Circle, designed by Anoop Bartariya—an imposing white marble structure adorned with carvings and arches.",
      distance: "4 km from MNIT",
      mapUrl: "https://www.google.com/maps/dir//RRQ2%2B6WW+Toran+Dwar+-+Gateway+of+Rajasthan+(%E0%A4%A4%E0%A5%8B%E0%A4%B0%E0%A4%A3+%E0%A4%A6%E0%A5%8D%E0%A4%B5%E0%A4%BE%E0%A4%B0+-+%E0%A4%97%E0%A5%87%E0%A4%9F%E0%A4%B5%E0%A5%87+%E0%A4%91%E0%A4%AB%E0%A4%BC+%E0%A4%B0%E0%A4%BE%E0%A4%9C%E0%A4%B8%E0%A5%8D%E0%A4%A5%E0%A4%BE%E0%A4%A8),+Jawahar+Circle,+Chainpura,+Jagatpura,+Jaipur,+Rajasthan+302018/@27.2022101,75.0623827,198289m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x396db5e797fdee63:0x44e4246c5fe4680c!2m2!1d75.8022919!2d26.8382077"
    },
    {
      name: "Hawa Mahal",
      image: "/images/hawa-mahal.jpg",
      description: "The iconic Palace of Winds, a stunning example of Rajput architecture with its 953 windows.",
      distance: "7.5 km from MNIT",
      mapUrl: "https://www.google.com/maps/place/Hawa+Mahal/@26.9240458,75.8267144,776m/data=!3m2!1e3!4b1!4m6!3m5!1s0x396db14b1bd30ba5:0x860e5d531eccb20c!8m2!3d26.9240458!4d75.8267144!16zL20vMDZrN3Fj?hl=en&entry=ttu&g_ep=EgoyMDI1MDYyMy4yIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "Amber Fort",
      image: "/images/amber-fort.jpg",
      description: "A magnificent fortress with stunning mirror work and intricate carvings, overlooking Maota Lake.",
      distance: "11 km from MNIT",
      mapUrl: "https://www.google.com/maps/place/Amber+Palace/@26.9854865,75.8469681,776m/data=!3m1!1e3!4m10!1m2!2m1!1samber+fort!3m6!1s0x396db05acbd20dfb:0x6221df6747147e2b!8m2!3d26.9854865!4d75.8513454!15sCgphbWJlciBmb3J0WgwiCmFtYmVyIGZvcnSSAQZjYXN0bGWqATIQATIeEAEiGuehHrA4-OuQ9b6Bixd1jlDFabuFOl24SmpcMg4QAiIKYW1iZXIgZm9ydOABAA!16zL20vMDgxanYz?entry=ttu&g_ep=EgoyMDI1MDYyMy4yIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "City Palace",
      image: "/images/city-palace.jpeg",
      description: "A blend of Rajasthani and Mughal architecture, home to the royal family of Jaipur.",
      distance: "8 km from MNIT",
      mapUrl: "https://www.google.com/maps/place/The+City+Palace/@26.9257943,75.8210965,776m/data=!3m2!1e3!4b1!4m6!3m5!1s0x396db40b8620b0c1:0x44801531017d7b60!8m2!3d26.9257943!4d75.8236714!16s%2Fm%2F07kctys?entry=ttu&g_ep=EgoyMDI1MDYyMy4yIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "Jantar Mantar",
      image: "/images/jantar-mantar.webp",
      description: "World's largest stone astronomical observatory with 19 architectural instruments.",
      distance: "7.8 km from MNIT",
      mapUrl: "https://www.google.com/maps/place/Jantar+Mantar/@26.924762,75.8219851,776m/data=!3m2!1e3!4b1!4m6!3m5!1s0x396db14c7ff57069:0xe94a0429a18dabbe!8m2!3d26.924762!4d75.82456!16zL20vMDdyNjdx?entry=ttu&g_ep=EgoyMDI1MDYyMy4yIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "Nahargarh Fort",
      image: "/images/Nahargarh-fort-2.jpg",
      description: "Overlooking the Pink City, offering panoramic views and stunning sunset vistas.",
      distance: "12 km from MNIT",
      mapUrl: "https://www.google.com/maps/place/Nahargarh+Fort/@26.9401659,75.8144624,776m/data=!3m2!1e3!4b1!4m6!3m5!1s0x396db15cf347f3d1:0xaaaa6e617ae9e8b!8m2!3d26.9401659!4d75.8170373!16zL20vMGdsbGN6?entry=ttu&g_ep=EgoyMDI1MDYyMy4yIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "Jal Mahal",
      image: "/images/jal-mahal.jpeg",
      description: "A stunning palace floating in the middle of Man Sagar Lake.",
      distance: "9 km from MNIT",
      mapUrl: "https://www.google.com/maps/place/Jal+Mahal/@26.9534682,75.8435631,776m/data=!3m2!1e3!4b1!4m6!3m5!1s0x396db11be9767295:0x97d34f11a313abd2!8m2!3d26.9534584!4d75.8461235!16zL20vMGQ5c3I0?entry=ttu&g_ep=EgoyMDI1MDYyMy4yIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "Albert Hall Museum",
      image: "/images/albert-hall-museum.jpeg",
      description: "The oldest museum in Rajasthan, showcasing rich cultural heritage.",
      distance: "7.2 km from MNIT",
      mapUrl: "https://www.google.com/maps/place/Albert+Hall+Museum/@26.9115849,75.8168371,777m/data=!3m1!1e3!4m10!1m2!2m1!1salbert+hall+museum!3m6!1s0x396db6b03af9295f:0x5bb4333133c6968!8m2!3d26.9115849!4d75.819412!15sChJhbGJlcnQgaGFsbCBtdXNldW1aFCISYWxiZXJ0IGhhbGwgbXVzZXVtkgEGbXVzZXVtqgE5EAEyHRABIhnr-9jCeh2n3zFjTaDF4AuWBdkDvoNhecYyMhYQAiISYWxiZXJ0IGhhbGwgbXVzZXVt4AEA!16s%2Fm%2F0c3xt3y?entry=ttu&g_ep=EgoyMDI1MDYyMy4yIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "Birla Mandir",
      image: "/images/Birla-Mandir-2.avif",
      description: "A beautiful white marble temple dedicated to Lord Vishnu and Goddess Lakshmi.",
      distance: "6.5 km from MNIT",
      mapUrl: "https://www.google.com/maps/place/Birla+Mandir,+Jaipur/@26.8929262,75.8127047,777m/data=!3m1!1e3!4m10!1m2!2m1!1sbirla+mandir+jaipur!3m6!1s0x396db699af2ea7af:0x7d979cd62bdc8058!8m2!3d26.8921693!4d75.8153093!15sChNiaXJsYSBtYW5kaXIgamFpcHVyWhUiE2JpcmxhIG1hbmRpciBqYWlwdXKSAQxoaW5kdV90ZW1wbGWqATsQATIeEAEiGn5mT5l2s3dUvUqj6IU61mR4DdElUeGmCZR4MhcQAiITYmlybGEgbWFuZGlyIGphaXB1cuABAA!16s%2Fm%2F04jj3y2?entry=ttu&g_ep=EgoyMDI1MDYyMy4yIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "Sambhar Lake",
      image: "/images/sambhar-lake.avif",
      description: "India's largest inland salt lake, famous for flamingos and salt production.",
      distance: "80 km from MNIT",
      mapUrl: "https://www.google.com/maps/place/Shakambari+Jheel/@26.9465223,74.8972825,49685m/data=!3m2!1e3!4b1!4m6!3m5!1s0x396c7a183183d66f:0xa6ba8911c37fa1ad!8m2!3d26.9260523!4d75.0961549!16zL20vMDVsZmJu?entry=ttu&g_ep=EgoyMDI1MDYyMy4yIKXMDSoASAFQAw%3D%3D"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Campora-one stop solution for MNIT Students</title>
      </Helmet>

      <div className="navbar-spacer"></div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 hero-content">
              <h1 className="display-4 fw-bold mb-4">Welcome to Campora</h1>
              <p className="lead mb-4">Your one-stop platform for academic resources, campus life, and student
                services. Connect, learn, and grow with the community.</p>
            </div>
            <div className="col-lg-6 d-none d-lg-block">
              <div className="hero-image-wrapper">
                <img src="/images/hero-image.jpg" alt="Students" className="img-fluid rounded-3 shadow-lg"
                  loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Feature Cards Section */}
      <section className="features-section py-5" id="features">
        <div className="container">
          <div className="row g-4 justify-content-center">
            <div className="col-lg-3 col-md-4 col-6">
              <Link to="/library" className="feature-card-link">
                <div className="feature-card modern-card">
                  <div className="feature-icon">
                    <i className="fas fa-graduation-cap"></i>
                  </div>
                  <h3>Library</h3>
                  <p>All about campus resources, books, and notes.</p>
                </div>
              </Link>
            </div>
            <div className="col-lg-3 col-md-4 col-6">
              <Link to="/shop" className="feature-card-link">
                <div className="feature-card modern-card">
                  <div className="feature-icon">
                    <i className="fas fa-shopping-bag"></i>
                  </div>
                  <h3>Uphaar</h3>
                  <p>Essential items delivered to your doorstep.</p>
                </div>
              </Link>
            </div>
            <div className="col-lg-3 col-md-4 col-6">
              <Link to="/marketplace" className="feature-card-link">
                <div className="feature-card modern-card">
                  <div className="feature-icon">
                    <i className="fas fa-store"></i>
                  </div>
                  <h3>Marketplace</h3>
                  <p>Buy, sell, and explore campus essentials.</p>
                </div>
              </Link>
            </div>
            <div className="col-lg-3 col-md-4 col-6">
              <Link to="/freshersguide" className="feature-card-link">
                <div className="feature-card modern-card">
                  <div className="feature-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <h3>Freshers Zone</h3>
                  <p>Guides, tips, and hacks for freshers.</p>
                </div>
              </Link>
            </div>
            <div className="col-lg-3 col-md-4 col-6">
              <Link to="/clubs" className="feature-card-link">
                <div className="feature-card modern-card">
                  <div className="feature-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <h3>Clubs and Sports</h3>
                  <p>All about Clubs and Sports of MNIT</p>
                </div>
              </Link>
            </div>
            <div className="col-lg-3 col-md-4 col-6">
              <Link to="/freelancer" className="feature-card-link">
                <div className="feature-card modern-card">
                  <div className="feature-icon">
                    <i className="fas fa-user-tie"></i>
                  </div>
                  <h3>Campus Freelance</h3>
                  <p>Find and offer freelance services within the campus.</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Jaipur Section */}
      <section className="explore-section" id="explore-section">
        <div className="container">
          <div className="explore-content">
            <h2 className="explore-title">Discover the Pink City</h2>
            <div className="timeline-container">
              {/* First row */}
              <div className="row">
                {locations.slice(0, 12).map((location, index) => (
                  <div key={index} className="col-lg-3 col-md-4 col-6">
                    <div className="location-point">
                      <div className="location-card">
                        <img src={location.image} alt={location.name} className="location-image" loading="lazy" />
                        <h3 className="location-title">{location.name}</h3>
                        <p className="location-description mobhide">{location.description}</p>
                        <a className="location-link" href={location.mapUrl} target="_blank" rel="noopener noreferrer">
                          <p className="location-distance">
                            <i className="fas fa-map-marker-alt"></i> {location.distance}
                          </p>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Include the chatbot CSS */}
      <link rel="stylesheet" href="/css/chatbot.css" />
    </>
  );
};

export default Home;
