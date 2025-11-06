import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./Header";
import Footer from "./Footer";

function AdmissionProcess() {
  return (
    <>
      <Header />

      <Container className="my-3">
        <h2 className="text-center mb-4 fw-bold display-6">
          🚘 Admission Process for Driving Mitra
        </h2>

        <Row className="g-4">
          {/* Step 1 */}
          <Col md={4}>
  <Card className="h-100 shadow-lg rounded-4 border-0 d-flex flex-column text-center">
    <Card.Body className="d-flex flex-column align-items-center">
      
      {/* Icon (optional) */}
      <div className="mb-3" style={{ fontSize: "50px", color: "#0d6efd" }}>
        {/* Agar icon use karna hai */}
      </div>
      
      {/* Title */}
      <Card.Title className="fw-bold fs-4 mb-3">1️⃣ Register First</Card.Title>

      {/* Text */}<br>
      </br>
     <Card.Text className="text-center text-muted mb-3" style={{ maxWidth: "90%" }}>
  Fill out the registration form with your <strong>basic details</strong> including your full name, phone number, and email address. 
  Make sure the information you provide is accurate, as it will be used to create your profile in our system. 
  Once submitted, your registration will be securely saved, giving you access to all the next steps in the Driving Mitra training process. 
</Card.Text>


      {/* Button */}
    <a href="/TrainerRegistration" className="btn btn-light btn-lg rounded-pill fw-bold">
            Registration
          </a>
    </Card.Body>
  </Card>
</Col>


          {/* Step 2 */}
          <Col md={4}>
            <Card className="h-100 shadow-lg rounded-4 border-0 d-flex flex-column text-center">
              <Card.Body className="d-flex flex-column">
                <Card.Title className="fw-bold fs-4 mb-3">2️⃣ Read the Instructions</Card.Title>
                <Card.Text className="flex-grow-1 text-muted text-center" style={{ maxWidth: "90%" }}>
  Carefully follow the instructions provided on this page. You will be guided step-by-step 
  on how to complete your payment securely using the QR code. Make sure to double-check all 
  the details before proceeding. Once your payment is confirmed, your registration will be 
  instantly updated in our system, allowing you to move forward smoothly with the next steps 
  of your driving training journey.This step ensures that your journey towards becoming a confident and safe driver starts smoothly.
</Card.Text>

              </Card.Body>
            </Card>
          </Col>

          {/* Step 3 */}
          <Col md={4}>
            <Card className="h-100 shadow-lg rounded-4 border-0 d-flex flex-column text-center">
              <Card.Body className="d-flex flex-column align-items-center">
                <Card.Title className="fw-bold fs-4 mb-1">3️⃣ Scan the QR Code</Card.Title>
                <Card.Img
                  src="/QR.jpeg"
                  alt="Scan QR Code"
                  className="rounded-3 mb-3"
                  style={{
                    width: "70%",
                    height: "auto",
                    objectFit: "contain",
                  }}
                />
                
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Extra Banner */}
        <Row className="mt-5">
          <Col>
            <Card className="border-0 shadow-lg rounded-4 text-center p-3">
              <Card.Title className="fw-bold fs-3 text-blue">
                ✅ Ready to Drive Safely!!
              </Card.Title>
              <Card.Img
                src="/ll.jpg"
                alt="Drive Safely"
                className="rounded-4 mt-3"
                style={{
                  width: "100%",
                  maxHeight: "350px",
                  objectFit: "cover",
                }}
              />
            </Card>
          </Col>
        </Row>
      </Container>

      <Footer />
    </>
  );
}

export default AdmissionProcess;
