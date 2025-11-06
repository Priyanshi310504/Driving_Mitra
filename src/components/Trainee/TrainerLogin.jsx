import  {  useState } from "react";
import Swal from 'sweetalert2';
import axios from 'axios'
import { FaEnvelope, FaLock, FaUserTie } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "../Header";
import { useNavigate } from "react-router-dom";

function  UserLogin() {
const navigate = useNavigate()

  const [logindata, setLoginData] = useState({ email: "", password: "" });

  const URL = "http://localhost:4000/trainee/TrainerLogin";
  const fetchData = (e) => {
    setLoginData({ ...logindata, [e.target.name]: e.target.value })
  }
const submitData = async (e) => {
  e.preventDefault();

  try {
    const serverResponse = await axios.post(URL, logindata);
console.log(serverResponse);

    const msg = serverResponse.data.status;

    if (msg === "success") {
      localStorage.setItem("emailKey", serverResponse.data.token);
localStorage.setItem("trainer", JSON.stringify(serverResponse.data.trainer)); 

      Swal.fire({
        title: "Login Successful!",
        text: "Welcome to Driving Mitra, Trainee!",
        icon: "success",
        confirmButtonColor: "#0d6efd",
        confirmButtonText: "Proceed to Dashboard",
        customClass: {
          popup: 'rounded-4',
        }
      }).then(() => {
        navigate("/trainerHome");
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
    backgroundImage: "url('/jj.webp')",
    backgroundSize: "cover",   // 👈 ye use karo
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
        {/* Glassmorphic Card */}
        <div
          className="p-5 rounded-4 shadow-lg"
          style={{
            width: "420px",
            background: "rgba(255, 255, 255, 0.15)", // transparent
            backdropFilter: "blur(15px)", // blur only on card
            WebkitBackdropFilter: "blur(15px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
      marginRight: "40%",

          }}
        >
          <div className="text-center mb-4">
            <FaUserTie size={65} className="text-primary mb-3" />
            <h2 className="fw-bold text-primary">Trainee Login</h2>
            <p className="text-muted">Sign in to your trainer account</p>
          </div>

          <form onSubmit={submitData}>
            <div className="mb-4">
              <label className="form-label fw-semibold">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-primary text-white">
                  <FaEnvelope />
                </span>
                <input
                  type="email"
                  name="email"
                  value={logindata.email}
                  onChange={fetchData}
                  className="form-control"
                  placeholder="trainer@example.com"
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-primary text-white">
                  <FaLock />
                </span>
                <input
                  type="password"
                  name="password"
                  value={logindata.password}
                  onChange={fetchData}
                  className="form-control"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            {/* Remember Me + Forgot Password */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check">
                <input type="checkbox" className="form-check-input" id="rememberMe" />
                <label className="form-check-label" htmlFor="rememberMe">
                  Remember me
                </label>
              </div>
              <a href="#" className="text-decoration-none text-primary fw-semibold">
                Forgot Password?
              </a>
            </div>

            <div className="d-grid mt-3">
              <button
                type="submit"
                className="btn btn-primary btn-lg rounded-pill shadow text-white"
              >
                Login
              </button>
            </div>
          </form>
        </div>
      </div>

  
    </>
  );
}

export default UserLogin;
