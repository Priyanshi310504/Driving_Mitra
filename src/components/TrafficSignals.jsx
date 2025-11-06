import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaTrafficLight } from "react-icons/fa";
import Header from "./Header";
import Footer from "./Footer";

function TrafficSignals() {
  // Data for signals
  const signals = [
    {
      color: "red",
      title: "Red Signal",
      description: "Stop immediately when you see the red light. It ensures road safety for everyone.",
      img: "/red-signal.jpg", // put in public folder
    },
    {
      color: "orange",
      title: "Yellow Signal",
      description: "Slow down and prepare to stop. Yellow is a warning that the signal will turn red soon.",
      img: "/yellow-signal.jpg", // put in public folder
    },
    {
      color: "green",
      title: "Green Signal",
      description: "You may go now! Green means safe to move, but always check surroundings first.",
      img: "/green-signal.jpg", // put in public folder
    },
  ];

  return (
    <>
      <Header />
      <div className="rules-hero">
  <h2 className="rules-heading">🚦 Traffic Signals & Their Meaning</h2>
  <p className="rules-subheading">
    Traffic lights guide vehicles and pedestrians on the road. 
    Knowing their meaning is the key to safe driving.
  </p>
</div>

<Container className="my-5">
  {/* Hero Section */}
  <div className="text-center mb-5">
    <h2 className="fw-bold display-6">🚘 Learn Traffic Signals</h2>
    <p className="text-muted fs-5">
      Every traffic light color has an important role. 
      Red means Stop, Yellow means Wait, and Green means Go safely.
    </p>
  </div>

        <Row className="g-4">
          {signals.map((signal, index) => (
            <Col md={4} key={index}>
              <Card className="h-100 text-center shadow-sm rounded-4">
                <div style={{ fontSize: "80px", color: signal.color, margin: "20px auto" }}>
                  <FaTrafficLight />
                </div>
                <Card.Body>
                  <Card.Title style={{ color: signal.color }}>{signal.title}</Card.Title>
                  <Card.Text>{signal.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        
        {/* ✅ Explanation Section */}
        <div className="mt-5 p-4 bg-light rounded-4 shadow-sm text-center">
          <h3>🚦 Importance of Traffic Lights</h3>
          <p>
            Traffic lights are the backbone of safe driving. They control the flow of vehicles and
            pedestrians on the road to prevent accidents.
          </p>
          <ul className="text-start d-inline-block">
            <li><b style={{color:"red"}}>Red:</b> Means STOP. It prevents accidents and keeps pedestrians safe.</li>
            <li><b style={{color:"orange"}}>Yellow:</b> Means READY/WAIT. It warns you that the signal is about to change.</li>
            <li><b style={{color:"green"}}>Green:</b> Means GO. But always move carefully and check surroundings first.</li>
          </ul>
          <p className="mt-3">
            Following traffic signals ensures discipline, reduces chaos, and saves lives on the road.
          </p>

          {/* ✅ Custom Traffic Light with 3 lights */}
          <div 
            style={{
              width: "80px",
              height: "220px",
              backgroundColor: "#222",
              borderRadius: "20px",
              padding: "15px",
              margin: "20px auto",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <div style={{
              width: "50px", height: "50px", borderRadius: "50%", backgroundColor: "red"
            }}></div>
            <div style={{
              width: "50px", height: "50px", borderRadius: "50%", backgroundColor: "orange"
            }}></div>
            <div style={{
              width: "50px", height: "50px", borderRadius: "50%", backgroundColor: "green"
            }}></div>
          </div>
        </div>
      </Container>

      <Footer />
    </>
  );
}

export default TrafficSignals;
