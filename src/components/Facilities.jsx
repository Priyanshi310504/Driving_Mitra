
import "../css/Facilities.css";
import React from "react";
import Header from "./Header";
import Footer from "./Footer";

import {
  FaCarSide,
  FaMotorcycle,
  FaClock,
  FaUserShield,
  FaChalkboardTeacher,
  FaStar,
  FaRoad,
  FaRegSmile,
} from "react-icons/fa";

function Facilities() {
  const facilities = [
    {
      icon: <FaCarSide />,
      title: "Four-Wheeler Training",
      description:
        "Comprehensive car driving lessons with structured modules for beginners and advanced learners.",
      color: "#007bff",
    },
    {
      icon: <FaMotorcycle />,
      title: "Two-Wheeler Training",
      description:
        "Specialized scooter and bike training sessions for safe and confident riding.",
      color: "#28a745",
    },
    {
      icon: <FaClock />,
      title: "Flexible Timings",
      description:
        "Morning, evening, and weekend batches available to suit students’ schedules.",
      color: "#ffc107",
    },
    {
      icon: <FaUserShield />,
      title: "Safety First",
      description:
        "Emphasis on road safety rules, defensive driving techniques, and traffic regulations.",
      color: "#dc3545",
    },
    {
      icon: <FaChalkboardTeacher />,
      title: "Certified Instructors",
      description:
        "Experienced and government-certified instructors to provide professional training.",
      color: "#17a2b8",
    },
    {
      icon: <FaStar />,
      title: "Feedback & Ratings",
      description:
        "Students can rate instructors and give feedback for continuous improvement.",
      color: "#6f42c1",
    },
    {
      icon: <FaRoad />,
      title: "Real Road Practice",
      description:
        "On-road practice sessions to build real confidence in traffic conditions.",
      color: "#20c997",
    },
    {
      icon: <FaRegSmile />,
      title: "Student Support",
      description:
        "Friendly support staff to assist with queries, scheduling, and learning materials.",
      color: "#fd7e14",
    },
  ];

  return (
    <>
      {/* ✅ Header Section */}
      <Header />

      {/* ✅ Hero Section with Heading + Tagline */}
      <div className="facilities-hero">
        <h2 className="facilities-heading">🚘 Why Choose Driving Mitra?</h2>
        <p className="facilities-subheading">
          We provide world-class driving training with safety, comfort, and
          flexible learning options for everyone.
        </p>
      </div>

      {/* ✅ Facilities Grid Section */}
      <div className="facilities-container">
        <div className="facilities-grid">
          {facilities.map((facility, index) => (
            <div className="facility-card" key={index}>
              <div
                className="facility-icon"
                style={{
                  color: facility.color,
                  backgroundColor: facility.color + "20",
                }}
              >
                {facility.icon}
              </div>
              <h3 className="facility-title">{facility.title}</h3>
              <p className="facility-description">{facility.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ Footer Section */}
      <Footer />
    </>
  );
}

export default Facilities;
