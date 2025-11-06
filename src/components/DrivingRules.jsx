import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "../css/DrivingRules.css";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaRoad,
  FaCarSide,
  FaWalking,
  FaRegHandshake,
  FaTrafficLight,
  FaMobileAlt,
  FaChild,
  FaShieldAlt,
} from "react-icons/fa";
import Header from "./Header";
import Footer from "./Footer";

function DrivingRules() {
  const rules = [
    {
      icon: <FaTrafficLight />,
      title: "Follow Traffic Signals",
      description:
        "Always obey red, yellow, and green lights. They ensure smooth traffic flow and prevent accidents.",
      color: "#ff4757",
    },
    {
      icon: <FaRoad />,
      title: "Stay in Your Lane",
      description:
        "Maintain lane discipline while driving. Use indicators while changing lanes.",
      color: "#1e90ff",
    },
    {
      icon: <FaCarSide />,
      title: "Speed Limit",
      description:
        "Drive within the prescribed speed limits. Overspeeding can cause serious accidents.",
      color: "#ffa502",
    },
    {
      icon: <FaWalking />,
      title: "Respect Pedestrians",
      description:
        "Always stop at zebra crossings and give priority to pedestrians.",
      color: "#2ed573",
    },
    {
      icon: <FaShieldAlt />,
      title: "Wear Seatbelt",
      description:
        "Always wear a seatbelt while driving. Safety comes first for both driver and passengers.",
      color: "#3742fa",
    },
    {
      icon: <FaMobileAlt />,
      title: "Don’t Use Mobile While Driving",
      description:
        "Avoid using mobile phones while driving. It distracts you and increases accident risk.",
      color: "#eccc68",
    },
    {
      icon: <FaChild />,
      title: "Child Safety",
      description:
        "Use child safety seats for children below 12 years. Ensure maximum protection.",
      color: "#ff6348",
    },
    {
      icon: <FaRegHandshake />,
      title: "Be Polite & Cooperative",
      description:
        "Respect fellow drivers and pedestrians. Politeness makes driving easier for everyone.",
      color: "#2f3542",
    },
    {
      icon: <FaCarSide />,
      title: "No Drunk Driving",
      description:
        "Never drink and drive. Alcohol reduces reaction time and can be fatal.",
      color: "#d63031",
    },
  ];

  return (
    <>
      <Header />

      {/* Hero Section */}
      <div className="rules-hero">
        <h2 className="rules-heading">🚦 Driving Rules & Safety</h2>
        <p className="rules-subheading">
          Safety comes first – follow these golden driving rules to keep
          yourself and others safe on the road.
        </p>
      </div>

      <Container className="my-5">
        {/* Section Title */}
        <div className="text-center mb-5">
          <h2 className="fw-bold display-6">🚘 Driving Rules & Road Safety</h2>
          <p className="text-muted fs-5">
            Good drivers follow rules. These rules keep you and others safe on
            the road.
          </p>
        </div>

        {/* Rules Grid */}
        <Row className="g-4 text-center">
          {rules.map((rule, index) => (
            <Col md={6} lg={4} key={index}>
              <div
                className="p-4 h-100 rounded-4 shadow-sm rule-box"
                style={{
                  background: "#fff",
                  transition: "transform 0.3s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-8px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <div
                  style={{
                    fontSize: "60px",
                    color: rule.color,
                    marginBottom: "15px",
                  }}
                >
                  {rule.icon}
                </div>
                <h5 className="fw-bold">{rule.title}</h5>
                <p className="text-muted">{rule.description}</p>
              </div>
            </Col>
          ))}
        </Row>

        {/* Info Section */}
        <div className="mt-5 p-4 bg-light rounded-4 shadow-sm text-center">
          <h3 className="fw-bold">Why Following Driving Rules is Important?</h3>
          <p className="text-muted fs-5">
            Driving rules are not just laws, they are safety measures. They
            reduce accidents, save lives, and make traffic smooth and
            disciplined. Every driver has a responsibility to follow these rules
            and ensure the safety of others on the road.
          </p>
        </div>
      </Container>

      <Footer />
    </>
  );
}

export default DrivingRules;
