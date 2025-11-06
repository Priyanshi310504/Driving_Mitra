import React, { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { FaCheckCircle, FaBullseye, FaLightbulb, FaTools } from "react-icons/fa";
import "../css/AboutUs.css";
const AboutUs = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );
    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="hero-section fade-in">
        <h1>About Driving Mitra</h1>
        <p>
          A complete web portal solution for a single driving school, connecting students with instructors, courses, and facilities in a seamless way.
        </p>
      </section>

      {/* Introduction */}
      <section className="section-light fade-in">
        <div className="container">
          <h2>Introduction</h2>
          <p>
            In today’s fast-paced lifestyle, learning how to drive is an essential life skill. Driving Mitra provides a seamless experience for viewing courses, instructors, schedules, and other facilities, while enabling online registration, admission, feedback, and direct communication with the school.
          </p>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="section-dark fade-in">
        <div className="container">
          <h2>Problem Statement</h2>
          <p>
            Students and working professionals often find it difficult to gather complete and accurate information about a driving school’s offerings, instructors, training structure, and enrollment procedures. Manual registration, lack of transparency, and scattered communication make the process time-consuming and frustrating.
          </p>
        </div>
      </section>

      {/* Objectives & Scope */}
      <section className="section-light fade-in">
        <div className="container">
          <h2 className="text-center mb-5">Objectives & Scope</h2>
          <div className="cards-grid">
            <div className="card">
              <h4><FaBullseye className="icon"/> Objectives</h4>
              <ul>
                <li><FaCheckCircle className="icon-check"/> User-friendly platform</li>
                <li><FaCheckCircle className="icon-check"/> Simplify enrollment online</li>
                <li><FaCheckCircle className="icon-check"/> View & choose instructors based on ratings</li>
                <li><FaCheckCircle className="icon-check"/> Admin manages operations efficiently</li>
              </ul>
            </div>
            <div className="card">
              <h4><FaLightbulb className="icon"/> Scope</h4>
              <ul>
                <li><FaCheckCircle className="icon-check"/> Tailored for single driving school</li>
                <li><FaCheckCircle className="icon-check"/> Students register, enroll, give feedback</li>
                <li><FaCheckCircle className="icon-check"/> Admin updates courses, manages admissions</li>
                <li><FaCheckCircle className="icon-check"/> Scalable for future enhancements</li>
              </ul>
            </div>
          </div>
        </div>
      </section>


      

      <Footer />
    </>
  );
};


export default AboutUs;
