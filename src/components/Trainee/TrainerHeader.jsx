import { Link, useNavigate } from "react-router-dom";

import { toast } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

function TrainerHeader() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("emailKey");
    localStorage.removeItem("trainer");
    toast.success("Logged out Successfully");
    navigate("/trainerLogin");
  };

  const navItems = [
    { path: "/", label: "Home", icon: "bi bi-house-door" },  // ✅ Redirects to login
    { path: "/TrainerEditProfile", label: "Edit Profile", icon: "fas fa-user-edit" },
    //{ path: "/editContact", label: "Edit Contact", icon: "bi bi-telephone" },
    { path: "/Feedback", label: "Feedback", icon: "fas fa-comments" },
    { path: "/viewCourses", label: "View Courses", icon: "fas fa-car" },
  
  
  ];

  return (
    <>
      {/* Top Navbar */}
      <nav className="navbar navbar-dark fixed-top shadow" style={{ backgroundColor: "#4B5EFF" }}>
        <div className="container-fluid">
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#sidebarMenu"
            aria-controls="sidebarMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <Link
            className="navbar-brand mx-auto d-flex align-items-center gap-2 fw-semibold fs-4 text-white"
            to="#"
          >
            <i className="fas fa-user-circle fa-lg text-light"></i>
            <span style={{ letterSpacing: "1px" }}>Trainee Panel</span>
          </Link>
        </div>
      </nav>

      {/* Sidebar */}
      <div
        className="offcanvas offcanvas-start text-white"
        tabIndex="-1"
        id="sidebarMenu"
        aria-labelledby="sidebarMenuLabel"
        style={{ backgroundColor: "#313866", width: "250px", marginTop: "56px" }}
      >
        <div className="offcanvas-header border-bottom">
          <h5
            className="offcanvas-title fw-bold d-flex align-items-center gap-2"
            id="sidebarMenuLabel"
          >
            <i className="fas fa-user text-primary"></i>
            <span style={{ letterSpacing: "0.5px" }}>Welcome, Trainee</span>
          </h5>

          <button
            type="button"
            className="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>

        {/* Sidebar Body */}
        <div className="offcanvas-body d-flex flex-column p-3">
          <ul className="nav nav-pills flex-column mb-auto">
            {navItems.map((item, index) => (
              <li className="nav-item mb-2" key={index}>
                <Link
                  to={item.path}
                  className={`nav-link d-flex align-items-center rounded ${
                    location.pathname === item.path ? "active-link" : "text-white"
                  }`}
                >
                  <i className={`${item.icon} me-2`}></i> {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <hr className="text-white" />

          <button className="btn btn-outline-light w-100 mt-2" onClick={logout}>
            <i className="fas fa-sign-out-alt me-2"></i> Logout
          </button>
        </div>
      </div>
    </>
  );
}

export default TrainerHeader;
