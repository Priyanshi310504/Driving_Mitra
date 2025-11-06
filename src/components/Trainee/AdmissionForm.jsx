import { useState } from "react";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import TrainerHeader from "../Trainee/TrainerHeader";


function AdmissionForm() {
  const URL = "http://localhost:4000/Trainee/admissionForm";

  const locationRef = useLocation();
  const { courseInfo } = locationRef.state;


  const [admission, setAdmission] = useState({
    course: courseInfo._id,
    fullName: "",
    userEmail: "",
    dateOfBirth: "",
    phone: "",
    address: ""
     
  });

  const fetchData = (e) => {
    setAdmission({ ...admission, [e.target.name]: e.target.value });
  };

  const submitData = async (e) => {
    e.preventDefault();
Swal.fire({
        title: "Thank You!",
        text: "You have been successfully enrolled in our program.We'll get back to you soon.",
        icon: "success",
        confirmButtonColor: "#007BFF"
      });
//     const formData = new FormData();
//     for (const key in admission) {
//       formData.append(key, admission[key]);
//     }

//     for(let [key,value] of formData.entries())
// {
//   console.log(`${key}:`,value);
//   }
    try {
      const serverResponse = await axios.post(URL, admission);
      console.log(serverResponse.data.message);
alert (serverResponse.data.message)
      setAdmission({
        course: courseInfo._id,
        fullName: "",
        userEmail: "",
        dateOfBirth: "",
        phone: "",
        address: "",
        
      });
    } catch (error) {
      console.log("error");
      
    }
  };

  return (
    <>
      <TrainerHeader />

    <div className="container mt-5">
      <h2 style={{marginTop:"60px"}}className="mb-4 text-center">Course Admission Form</h2>

      <div className="card shadow p-4">
        <h5 className="mb-3 text-primary">Course Details</h5>
        {/* <p><strong>Course Name:</strong> {courseInfo.course_name}</p>
        <p><strong>Fee:</strong> ₹{courseInfo.course_fee}</p>
        <p><strong>Duration:</strong> {courseInfo.course_duration}</p> */}

        <form onSubmit={submitData}>
          <div className="form-group mb-3">
            <label>Full Name</label>
            <input
              type="text"
              className="form-control"
              name="fullName"
              value={admission.fullName}
              onChange={fetchData}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label>Email Address</label>
            <input
              type="email"
              className="form-control"
              name="userEmail"
              value={admission.userEmail}
              onChange={fetchData}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label>Date of Birth</label>
            <input
              type="date"
              className="form-control"
              name="dateOfBirth"
              value={admission.dateOfBirth}
              onChange={fetchData}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label>Phone Number</label>
            <input
              type="tel"
              className="form-control"
              name="phone"
              value={admission.phone}
              onChange={fetchData}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label>Address</label>
            <textarea
              className="form-control"
              name="address"
              value={admission.address}
              onChange={fetchData}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-10">
            Submit Admission
          </button>
        </form>
      </div>
    </div>
    </>
  );
}

export default AdmissionForm;
