import AdminHeader from "./AdminHeader.jsx"
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminHome() {
  const URL = "http://localhost:4000/admin/adminProfile";
  const navigate = useNavigate();

  const [profile, setProfile] = useState({ name: "", email: "", password: "" });

  const emailId = localStorage.getItem("emailKey");
  const fetchData = async () => {
    if (emailId === null) {
      navigate("/adminLogin");
    } else {
      try {
        const params = { email: emailId };
        const serverResponse = await axios.get(URL, { params });
        console.log(serverResponse.data.profileData);
        setProfile(serverResponse.data.profileData); // set profile object
        localStorage.setItem("admin", JSON.stringify(serverResponse.data.profileData));
      } catch (error) {
        console.log("error");
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <AdminHeader />

      {/* Background + overlay */}
      <div
        style={{
          minHeight: "100vh",
          backgroundImage: "url('/admi.avif')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        
              <div className="row justify-content-center">
                <div className="col-md-8">
                  <div className="card border-0 shadow-sm p-4 rounded-4 bg-white text-center">
                    

        
        <h1 style={{marginTop:"60px"}}className="text-center fw-bold text-dark ">Admin Profile Information</h1>
              <h2 className="text-center text-dark fw-bold mb-4">
                <i className="fas fa-user-shield me-2"></i>Welcome Admin!
              </h2>

              <div className="row justify-content-center">
                <div className="col-md-8">
                  <div className="card border-0 shadow-sm p-4 rounded-4 bg-white text-center">
                    

                    <div className="mb-3 fs-5">
                      <strong>Name:</strong> {profile.name}
                    </div>
                    <div className="mb-3 fs-5">
                      <strong>Email:</strong> {profile.email}
                    </div>
                    <div className="mb-3 fs-5">
                      <strong>Phone:</strong> {profile.phone}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>
            </div>
            </div>

          
     
    </>
  );
}

export default AdminHome;
