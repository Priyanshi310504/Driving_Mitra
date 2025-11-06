import React from 'react'
import {Link,useNavigate} from 'react-router-dom'
import { toast } from "react-toastify";

function AdminHeader() {
 const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("emailKey");
    localStorage.removeItem("admin");
    toast.success("Logged out Successfully");
    navigate("/adminLogin");
  };

  return (<>
<nav className="navbar navbar-dark fixed-top shadow-sm" style={{ backgroundColor: "#4b6cb7", padding: "0.7rem 1rem" }}>
  <div className="container-fluid">
    <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#sidebarMenu" aria-controls="sidebarMenu">
      <span className="navbar-toggler-icon"></span>
    </button>
    <Link className="navbar-brand mx-auto fw-bold text-white fs-5" to="#">
      <i className="fas fa-car-side me-2"></i>Driving Mitra - Admin Panel
    </Link>
  </div>
</nav>

<div
  className="offcanvas offcanvas-start text-white"
  style={{ backgroundColor: "#4b6cb7", width: "220px", marginTop: "56px" }}
  tabIndex="-1"
  id="sidebarMenu"
  aria-labelledby="sidebarMenuLabel"
>
  <div className="offcanvas-header border-bottom border-light">
    
    <h5 className="offcanvas-title fw-semibold text-white" id="sidebarMenuLabel">
  <i className="fas fa-user-gear me-2"></i>
  Welcome<br />
  <span style={{ fontSize: "18px", marginLeft: "26px" }}>Admin</span>
</h5>

    <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
  </div>

  <div className="offcanvas-body">
    <ul className="navbar-nav">
    <li className="nav-item mb-2">
  <Link className="nav-link text-white" to="/">
    <i className="fas fa-home me-2"></i>Home
  </Link>
</li>
      <li className="nav-item mb-2">
        <Link className="nav-link text-white" to="/addCourse">
          <i className="fas fa-user-edit me-2"></i>Add Courses
        </Link>
      </li>
        <li className="nav-item mb-2">
        <Link className="nav-link text-white" to="/AllAdmissions">
          <i className="fas fa-file-alt me-2"></i>All Admissions Details
        </Link>
      </li>
      <li className="nav-item mb-2">
        <Link className="nav-link text-white" to="/allContacts">
          <i className="fas fa-address-book me-2"></i>All Contacts Details
        </Link>
      </li>
      <li className="nav-item mb-2">
        <Link className="nav-link text-white" to="/allFeedbacks">
          <i className="fas fa-comments me-2"></i>All Feedbacks Details
        </Link>
      </li>
  <li className="nav-item mb-2">
        <Link className="nav-link text-white" to="/allInstructors">
        

          <i className="fas fa-id-card me-2"></i>All Instructors Details
        </Link>
      </li>
        


      <li className="nav-item mb-4">
        
        <Link className="nav-link text-white" to="/instructorRegistration">
          <i className="fas fa-tasks me-2"></i>Instructor Registration
        </Link>
      </li>

      <button
  className="btn btn-light d-flex align-items-center justify-content-center gap-2 px-3 py-2 mt-2 rounded shadow-sm"
  onClick={logout}
  style={{ fontSize: "14px", width: "120px" }}
>
  <i className="fas fa-sign-out-alt"></i> Logout
</button>

    </ul>
  </div>
</div>



       </>)
}

export default AdminHeader
