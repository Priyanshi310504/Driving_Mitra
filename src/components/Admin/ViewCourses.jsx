import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import TrainerHeader from "../Trainee/TrainerHeader";
import "../../css/viewcourse.css";

function ViewCourses() {
  const URL = "http://localhost:4000/trainee/viewCourse";



  const [course, setCourse] = useState([]);

  const fetchData = async () => {
    try {
      const serverResponse = await axios.get(URL);
      const serverData = serverResponse.data.objectData;
      setCourse(serverData);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);


  return (
    <>
      <TrainerHeader />
      <div className="view-courses-container">
        <h1 className="page-title">Available Courses</h1>
        <div className="card-grid">
          {course.map((c) => (
            <div className="course-card" key={c._id}>
              <img
                src={`http://localhost:4000/coursePics/${c.course_pic}`}
                alt={c.course_name}
                className="course-img"
              />
              <div className="course-info">
                <h2 className="course-name">{c.course_name}</h2>
                <p className="course-detail"><strong>Fee:</strong> ₹{c.course_fee}</p>
                <p className="course-detail"><strong>Duration:</strong> {c.course_duration}</p>
                <p className="course-desc">{c.course_description}</p>
                <div className="d-grid">
                 <Link to= "/AdmissionForm" state={{courseInfo:c}} > 
                  <button type="submit" className="btn btn-primary btn-lg rounded-pill shadow-sm">  Enroll Now</button>
                  </Link>
                </div>
                
                
<a href={`https://wa.me/+919621287427?text=}`}>  Chat With Admin</a>

              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default ViewCourses;
