import AdminHeader from "./AdminHeader";
import Swal from "sweetalert2";
import { useState,useEffect } from "react";
import axios from "axios";
import {FaChalkboardTeacher,FaDollarSign,FaClock,FaAlignLeft,FaImage} from 'react-icons/fa';
import Footer from "../Footer";

function AddCourse() {
  const URL="http://localhost:4000/Admin/addCourse"

  const [courseData,setCourseData]=useState({
    course_name:"",
    course_fee:"",
    course_duration:"",
    course_description:"",
  })
  const [pic,setPic]=useState(null)

  const fetchData=(e)=>{
    const {name,value,type,files}=e.target; 
    if(type==="file"){
      setPic(files[0]);
    }
    else{
      setCourseData({...courseData,[name]:value});
    }
  };

  const submitData=async (e)=>{
    e.preventDefault()

    Swal.fire({
      title: "Thank You!",
      text: "Your Course has been added successfully.",
      icon: "success",
      confirmButtonColor: "#007BFF"
    });

    const formData=new FormData();
    for (const key in courseData) {
      formData.append(key,courseData[key]);
    }
    if(pic){
      formData.append("pic",pic);
    }

    try{
      const serverResponse=await axios.post(URL,formData)
      console.log(serverResponse.data.message);
      alert(serverResponse.data.message)
      setCourseData({
        course_name:"",
        course_fee:"",
        course_duration:"",
        course_description:"",
      })
      setPic(null)
    }
    catch(error){
      console.log("error");
    }
  }

  return (
    <>
    <AdminHeader/>
     <section 
        style={{ 
          backgroundImage: "url('/bg1.avif')", // 👈 background from public folder
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          minHeight: "100vh",
          padding: "60px 20px"
        }}
      >
        
        
          <div className="container">
            <div className="mx-auto" style={{ maxWidth: "800px" }}>
              
              {/* Page Heading */}
              <div className="text-center mb-1">
                <h1 className="fw-bold text-white" style={{ letterSpacing: "1px" }}>
                  Add Your Course
                </h1>
                <p className="text-white">
                  Fill out the details below to add a new driving course to Driving Mitra.
                </p>
              </div>

              {/* Card Form */}
              <div className="card shadow border-0 rounded-4 p-4">
                <form onSubmit={submitData}>
                  
                  {/* Course Name */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      <FaChalkboardTeacher className="me-2 text-primary" /> Course Name
                    </label>
                    <input
                      type="text"
                      name="course_name"
                      value={courseData.course_name}
                      onChange={fetchData}
                      className="form-control form-control-lg"
                      placeholder="Enter course title"
                      required
                    />
                  </div>

                  {/* Course Fee */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      <FaDollarSign className="me-2 text-success" /> Course Fee
                    </label>
                    <input
                      type="number"
                      name="course_fee"
                      value={courseData.course_fee}
                      onChange={fetchData}
                      className="form-control form-control-lg"
                      placeholder="Enter fee in INR"
                      required
                    />
                  </div>

                  {/* Duration */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      <FaClock className="me-2 text-warning" /> Course Duration
                    </label>
                    <input
                      type="text"
                      name="course_duration"
                      value={courseData.course_duration}
                      onChange={fetchData}
                      className="form-control form-control-lg"
                      placeholder="e.g. 4 weeks, 10 hours"
                      required
                    />
                  </div>

                  {/* Description */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      <FaAlignLeft className="me-2 text-info" /> Course Description
                    </label>
                    <textarea
                      name="course_description"
                      rows="4"
                      value={courseData.course_description}
                      onChange={fetchData}
                      className="form-control form-control-lg"
                      placeholder="Briefly describe the course"
                      required
                    ></textarea>
                  </div>

                  {/* Course Picture */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      <FaImage className="me-2 text-danger" /> Upload Course Picture
                    </label>
                    <input
                      type="file"
                      name="course_pic"
                      onChange={fetchData}
                      className="form-control form-control-lg"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="d-grid">
                    <button 
                      type="submit" 
                      className="btn btn-primary btn-lg rounded-pill shadow-sm fw-bold"
                      style={{ letterSpacing: "0.5px" }}
                    >
                      Submit Course
                    </button>
                  </div>

                </form>
              </div>

            </div>
          </div>
      
      </section>
      <Footer/>
    </>
  );
}

export default AddCourse;
