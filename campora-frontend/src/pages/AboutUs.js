import React from "react";
import { Helmet } from "react-helmet";

const makers = [
  {
    name: "Amit Kumar",
    avatar: "/images/team/amit.webp",
    bio: "MNIT second year CSE student. Full Stack Developer",
    instagram: "https://www.instagram.com/amit_.6217",
    linkedin: "https://www.linkedin.com/in/amit6217"
  },
  {
    name: "Rishi Kataria",
    avatar: "/images/team/rishi.jpg",
    bio: "MNIT second year CSE student. Full Stack Developer",
    instagram: "https://www.instagram.com/_the_sage_00",
    linkedin: "https://www.linkedin.com/in/rishi-kataria-14998331b"
  },
  {
    name: "Anshuman Singh",
    avatar: "/images/team/anshuman.jpg",
    bio: "MNIT second year AIDE student. works with ML, Generative AI, Agentic AI and  RAG.",
    instagram: "https://www.instagram.com/anshumansingh_22",
    linkedin: "https://www.linkedin.com/in/anshuman-rajawat-87753a314"
  },
  {
    name: "Ritesh",
    avatar: "/images/team/ritesh.jpg",
    bio: "MNIT second year Chemical engineering student. UI/UX Designer & Marketing Head of Campora.",
    instagram: "https://www.instagram.com/riteshrks16",
    linkedin: "https://www.linkedin.com/in/ritesh-kumar-singh-188b9a255"
  },
  {
    name: "Shivam Pareek",
    avatar: "/images/team/shivam.jpg",
    bio: "MNIT second year CSE student. Backend Devloper",
    instagram: "#",
    linkedin: "#"
  },
];

const instagramSvg = (
  <svg width="38" height="38" viewBox="0 0 448 512" fill="currentColor"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" /></svg>
);
const linkedinSvg = (
  <svg width="38" height="38" viewBox="0 0 448 512" fill="currentColor"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" /></svg>
);

const AboutUs = () => (
  <div className="about-us-page" style={{ minHeight: '100vh' }}>
    <Helmet>
      <title>About Us - Campora Team</title>
    </Helmet>
    {/* Hero Section */}
    <section className="about-hero-section mb-5">
      <div className="container py-3">
        <div className="row justify-content-center align-items-center">
          <div className="col-lg-10 text-center">
            <h1 className="display-5 display-md-4 display-lg-3 fw-bold mb-3 text-white">
              Meet the Team Escape
            </h1>
            <p>
              We are a passionate group of MNIT students dedicated to building the best campus experience platform.
              Our mission is to connect, empower, and inspire the student community through technology and teamwork.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* Team Cards Section */}
    <section className="container py-3 ">
      <h2 className="text-center mb-5 fw-bold" style={{ color: '#141E61' }}>Our Team</h2>
      <div className="row justify-content-center g-4">
        {makers.map((maker, idx) => (
          <div className="col-md-4 col-lg-3 col-6 d-flex flex-column align-items-center" key={maker.name}>
            <div className="uiverse-img-card">
              <img src={maker.avatar} alt={maker.name} className="uiverse-img-bg" />
              <div className="uiverse-img-overlay">
                {maker.instagram && maker.instagram !== "#" && (
                  <a href={maker.instagram} target="_blank" rel="noopener noreferrer" className="uiverse-overlay-icon">
                    {instagramSvg}
                  </a>
                )}
                {maker.linkedin && maker.linkedin !== "#" && (
                  <a href={maker.linkedin} target="_blank" rel="noopener noreferrer" className="uiverse-overlay-icon">
                    {linkedinSvg}
                  </a>
                )}
              </div>
            </div>
            <div className="uiverse-card-bio text-center">
              <strong>{maker.name}</strong>
              <p>{maker.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
    <link rel="stylesheet" href="/css/AboutUs.css" />
  </div>
);

export default AboutUs; 