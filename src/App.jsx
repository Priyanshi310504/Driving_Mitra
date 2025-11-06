import { Routes, Route } from 'react-router-dom';
import Carousel from './components/Carousel.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import ContactUs from './components/ContactUs.jsx';
import FeedBack from './components/Trainee/Feedback.jsx';





import { FaArrowRight } from "react-icons/fa";

const courses = [
  {
    title: "Four-Wheeler Training",
    description: "Comprehensive car driving lessons with certified instructors.",
    icon: "🚗",
    color: "#007bff",
  },
  {
    title: "Two-Wheeler Training",
    description: "Safe scooter and bike training sessions.",
    icon: "🏍️",
    color: "#28a745",
  },
  {
    title: "Flexible Timings",
    description: "Morning, evening, and weekend batches available.",
    icon: "⏰",
    color: "#ffc107",
  },
];

const testimonials = [
  {
    name: "Priya R.",
    feedback: "Best driving school ever! Learned very efficiently.",
  },
  {
    name: "Rohan K.",
    feedback: "Certified instructors and very professional environment.",
  },
  {
    name: "Anjali S.",
    feedback: "Flexible timings and great support throughout training.",
  },
];

const Home = () => {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section 
      >
      </section>

      {/* Carousel */}
      <Carousel />

      {/* Courses Section */}
      <section style={{ padding: "10px 10px", backgroundColor: "#e3f2fd" }}>
        <div className="container">
          <h2 className="text-center fw-bold mb-2">Our Courses</h2>
          <div className="d-flex flex-wrap justify-content-center gap-4">
            {courses.map((course, index) => (
              <div
                key={index}
                className="shadow-lg rounded-4 p-4 text-center"
                style={{
                  width: "250px",
                  backgroundColor: "#ffffffff",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
                }}
              >
                <div
                  style={{
                    fontSize: "3rem",
                    marginBottom: "15px",
                  }}
                >
                  {course.icon}
                </div>
                <h5 className="fw-bold mb-2">{course.title}</h5>
                <p className="text-muted">{course.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Testimonials Section */}
      <section style={{ padding: "10px 10px", backgroundColor: "#e3f2fd" }}>
        <div className="container">
          <h2 className="text-center fw-bold mb-2">What Our Students Say</h2>
          <div className="d-flex flex-wrap justify-content-center gap-4">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="shadow-lg rounded-4 p-4 text-center"
                style={{ width: "250px", backgroundColor: "#ffffffff" }}
              >
                <p style={{ fontStyle: "italic" }}>"{t.feedback}"</p>
                <h6 className="fw-bold mt-3">{t.name}</h6>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" style={{ padding: "60px 20px", backgroundColor: "#1e81e4ff" }}>
        <div className="container text-center text-white">
          <h2 className="fw-bold mb-3">Ready to Start Driving?</h2>
          <p className="mb-4">Contact our team and book your course today!</p>
          <a href="/contactus" className="btn btn-light btn-lg rounded-pill fw-bold">
            Contact Us
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
