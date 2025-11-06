import Header from "./Header"; 
import Footer from './Footer';
import Swal from 'sweetalert2';
import axios from "axios";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FaUser, FaEnvelope, FaPhoneAlt, FaCommentDots } from "react-icons/fa";



const ContactUs = () => {
  const [contact, setContact] = useState({ name: "", email: "", phone: "", question: "" });
  const URL = "http://localhost:4000/addContact";

  function fetchData(e) {
    setContact({ ...contact, [e.target.name]: e.target.value });
  }

  async function submitData(e) {
    e.preventDefault();
    try {
      const response = await axios.post(URL, contact);
      console.log(response);

      Swal.fire({
        title: "Thank You!",
        text: "Your details have been submitted. We'll get back to you soon.",
        icon: "success",
        confirmButtonColor: "#007BFF"
      });

      setContact({ name: "", email: "", phone: "", question: "" });
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <Header />
    <section
    
  style={{
    background: "url('/us.jpg') no-repeat center center/cover",
    minHeight: "100vh",
    padding: "10px 20px",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "flex-end", // or "center"
    position: "relative",
  }}
>

     

      <div
        className="shadow-lg rounded-4 bg-white"
        style={{
          maxWidth: "650px",
          width: "100%",
          padding: "30px",
          zIndex: 1,
        }}
      >
        {/* ✅ Heading */}
<div className="text-start mb-1" style={{ paddingLeft: "10px" }}>
  <h2 className="fw-bold text-primary mb-2">
    🚗 Drive With Confidence
  </h2>
  <p className="text-muted">
    Need help or have questions about our courses? Fill out the form and our team will assist you.
  </p>
</div>
        {/* ✅ Form */}
        <form onSubmit={submitData}>
          {/* Full Name */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Full Name</label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <FaUser className="text-primary" />
              </span>
              <input
                type="text"
                name="name"
                className="form-control border-start-0"
                placeholder="John Doe"
                value={contact.name}
                onChange={fetchData}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Email Address</label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <FaEnvelope className="text-success" />
              </span>
              <input
                type="email"
                name="email"
                className="form-control border-start-0"
                placeholder="example@domain.com"
                value={contact.email}
                onChange={fetchData}
                required
              />
            </div>
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Phone Number</label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <FaPhoneAlt className="text-danger" />
              </span>
              <input
                type="tel"
                name="phone"
                className="form-control border-start-0"
                placeholder="9876543210"
                value={contact.phone}
                onChange={fetchData}
                required
              />
            </div>
          </div>

          {/* Message */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Your Message</label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <FaCommentDots className="text-warning" />
              </span>
              <textarea
                name="question"
                className="form-control border-start-0"
                rows="4"
                placeholder="Type your message..."
                value={contact.question}
                onChange={fetchData}
                required
              ></textarea>
            </div>
          </div>

          {/* Submit */}
          <div className="d-grid">
            <button
              type="submit"
              className="btn btn-lg rounded-pill"
              style={{
                background: "linear-gradient(90deg, #007bff, #00c6ff)",
                color: "#fff",
                border: "none",
                transition: "all 0.3s ease",
              }}
            >
              Send Message 🚀
            </button>
          </div>
        </form>
      </div>
    </section>




      <Footer />
    </>
  );
};

export default ContactUs;