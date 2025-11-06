import { useState } from "react";
import Swal from 'sweetalert2';
import axios from 'axios'
import { FaEnvelope, FaLock } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../Header";

import { useNavigate } from "react-router-dom";
import { FaUserShield } from "react-icons/fa";  // Admin shield icon



function  AdminLogin(){
const navigate = useNavigate()
 
  const [logindata, setLoginData] = useState({ email: "", password: "" });

  const URL = "http://localhost:4000/Admin/AdminLogin";
  const fetchData = (e) => {
    setLoginData({ ...logindata, [e.target.name]: e.target.value })
  }

  const submitData = async(e) => {
e.preventDefault()
 try {
    const serverResponse = await axios.post(URL, logindata);
console.log(serverResponse);
    
    const msg = serverResponse.data.status;

    if (msg === "success") {
      localStorage.setItem("emailKey", serverResponse.data.token);
localStorage.setItem("admin", JSON.stringify(serverResponse.data.admin)); 


      Swal.fire({
        title: "Login Successful!",
        text: "Welcome to Driving Mitra, Admin!",
        icon: "success",
        confirmButtonColor: "#0d6efd",
        confirmButtonText: "Proceed to Dashboard",
        customClass: {
          popup: 'rounded-4',
        }
      }).then(() => {
        navigate("/adminHome");
      });

    } else {
      Swal.fire({
        title: "Login Failed",
        text: "Invalid email or password. Please try again.",
        icon: "error",
        confirmButtonColor: "#dc3545",
        confirmButtonText: "Retry",
        customClass: {
          popup: 'rounded-4',
        }
      });
    }

  } catch (error) {
    console.error(error);
    Swal.fire({
      title: "Server Error",
      text: "Something went wrong. Please try again later.",
      icon: "warning",
      confirmButtonColor: "#ffc107",
      confirmButtonText: "Okay",
      customClass: {
        popup: 'rounded-4',
      }
    });
  }
};


  return (
    <>
      <Header />
<div
  style={{
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage: "url('/admin.png')", // public folder se image
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    padding: "30px",
  }}
>
  <div
    className="shadow-lg rounded-4 p-5"
    style={{
      marginTop: "1px",
      width: "400px",
      background: "rgba(255, 255, 255, 0.15)",
      backdropFilter: "blur(20px)",
      border: "1px solid rgba(255, 255, 255, 0.3)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
      animation: "fadeIn 1s ease-in-out",
      maxWidth: "500px",
      margin: "auto",
      marginRight: "55%",
    }}
  >
    {/* Logo / Icon */}
    <div
      className="d-flex align-items-center justify-content-center mb-3"
      style={{
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        background: "rgba(255,255,255,0.2)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
        margin: "0 auto",
      }}
    >
      <FaUserShield size={50} color="white" />
    </div>

    {/* Heading */}
    <h2
      className="text-center fw-bold mb-4"
      style={{
        color: "white",
        textShadow: "0 2px 10px rgba(0,0,0,0.5)",
        letterSpacing: "1px",
      }}
    >
      Driving Mitra
    </h2>
    <h5
      className="text-center mb-4"
      style={{ color: "white", opacity: "0.9" }}
    >
      Welcome Admin
    </h5>

    {/* Form */}
    <form onSubmit={submitData}>
      <div className="mb-4">
        <div className="input-group">
          <span className="input-group-text bg-white border-0 rounded-start">
            <FaEnvelope className="text-primary" />
          </span>
          <input
            type="email"
            name="email"
            value={logindata.email}
            onChange={fetchData}
            className="form-control border-0 shadow-sm"
            placeholder="admin@example.com"
            required
          />
        </div>
      </div>

      <div className="mb-4">
        <div className="input-group">
          <span className="input-group-text bg-white border-0 rounded-start">
            <FaLock className="text-primary" />
          </span>
          <input
            type="password"
            name="password"
            value={logindata.password}
            onChange={fetchData}
            className="form-control border-0 shadow-sm"
            placeholder="Enter your password"
            required
          />
        </div>
      </div>

      <div className="d-grid mt-4">
        <button
          type="submit"
          className="btn btn-primary btn-lg rounded-pill"
          style={{
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.background = "#1d4ed8")
          }
          onMouseOut={(e) => (e.currentTarget.style.background = "")}
        >
          Login
        </button>
      </div>

      <p className="text-center mt-3 small text-light">
        Forgot password?{" "}
        <a href="#" className="text-white">
          Reset
        </a>
      </p>
    </form>
  </div>
</div>


     
    </>
  );
}

export default AdminLogin;
