import Swal from 'sweetalert2';
import axios from "axios";
import { useState ,useEffect} from "react";
import { FaUser, FaEnvelope, FaCommentDots } from "react-icons/fa";
import 'bootstrap-icons/font/bootstrap-icons.css';
import TrainerHeader from './TrainerHeader';
import Footer from '../Footer'
import { useNavigate } from 'react-router-dom';


  
const FeedBack = () => {
  const navigate = useNavigate();
  const email = localStorage.getItem("emailKey")
  const trainee= JSON.parse(localStorage.getItem("trainee"));

  useEffect(() => {
    if (!email || !trainee) {
      navigate("/trainerlogin"); // 🔁 Adjust path as per your route
    }
  }, [email, trainee, navigate]);

  if (!email || !trainee) return null; // Prevent rendering before redirect


  const [feedback, setFeedBack] = useState({name: trainee.name, email:email, rating: "", remark: ""});

const URL = "http://localhost:4000/trainee/addFeedBack";


  function fetchData(e) {
    setFeedBack({ ...feedback, [e.target.name]: e.target.value });
  }

  function handleRating(ratingValue) {
    setFeedBack({ ...feedback, rating: ratingValue });
  }

  async function submitData(e) {
    e.preventDefault();
    try {
      const response = await axios.post(URL, feedback);
      console.log(response);

      Swal.fire({
        title: "Thank You!",
        text: "Your feedback has been submitted successfully!",
        icon: "success",
        confirmButtonColor: "#007BFF"
      })
       setFeedBack({ name: "", email: "", rating: "", remark: "" });

      

      // Reset form after alert
     
    } catch (error) {
      console.log(error);
     
    }
  }

  return (
    <>
     <TrainerHeader/>
      <section
        style={{
          backgroundColor: "#5465c0ff",
          padding: "30px 20px 80px",
          minHeight: "100vh"
        }}
      >
        <div className="container">
          <div className="mx-auto" style={{ maxWidth: "650px", marginTop: "5px" }}>
            <div className="bg-white p-5 shadow rounded-4 border">
              <div className="text-center mb-4">
                <h2 className="fw-bold text-primary">FeedBack</h2>
                <p className="text-muted mb-0">We’d love to hear from you. Fill out the form below.</p>
              </div>

              <form onSubmit={submitData}>
                {/* Full Name */}
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <div className="input-group">
                    <span className="input-group-text"><FaUser /></span>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-control"
                      placeholder="John Doe"
                      value={feedback.name}
                      onChange={fetchData}
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text"><FaEnvelope /></span>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-control"
                      placeholder="example@domain.com"
                      value={feedback.email}
                      onChange={fetchData}
                      required
                    />
                  </div>
                </div>

                {/* Star Rating */}
                <div className="mb-4">
                  <label className="form-label">Rate Your Experience</label>
                  <div className="text-warning fs-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <i
                        key={star}
                        className={`bi ${star <= feedback.rating ? "bi-star-fill" : "bi-star"} me-1`}
                        style={{ cursor: "pointer" }}
                        onClick={() => handleRating(star)}
                      ></i>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="mb-4">
                  <label htmlFor="remark" className="form-label">Your Remarks</label>
                  <div className="input-group">
                    <span className="input-group-text"><FaCommentDots /></span>
                    <textarea
                      id="remark"
                      name="remark"
                      className="form-control"
                      rows="4"
                      placeholder="Type your remark..."
                      value={feedback.remark}
                      onChange={fetchData}
                      required
                    ></textarea>
                  </div>
                </div>

                {/* Submit */}
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg rounded-pill shadow-sm">
                    Send Message
                  </button>
                </div>
              </form>

            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default FeedBack;












// import { useNavigate } from 'react-router-dom';
// import { useEffect, useState } from 'react';

// const FeedBack = () => {
//   const navigate = useNavigate();

//   const email = localStorage.getItem("emailKey");
//   const trainee = JSON.parse(localStorage.getItem("trainee"));

//   useEffect(() => {
//     if (!email || !trainee) {
//       navigate("/trainerlogin"); // 🔁 Adjust path as per your route
//     }
//   }, [email, trainee, navigate]);

//   if (!email || !trainee) return null; // Prevent rendering before redirect

//   const [feedback, setFeedBack] = useState({
//     name: trainee.name,
//     email: email,
//     rating: "",
//     remark: ""
//   });

//   // ... rest of your existing code
