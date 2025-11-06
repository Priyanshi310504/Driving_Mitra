import Swal from 'sweetalert2';
import axios from 'axios';
import { useState,useRef } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaCity, FaTransgender, FaFileUpload, FaAddressBook, FaLock } from 'react-icons/fa';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Header from '../Header';
import Footer from '../Footer';

const TrainerRegistration = () => {
  const fileInputRef= useRef(null);
  const [regData, setRegData] = useState({
    email: '', password: '', name: '', phone: '', city: '',
    qualification: '', experience: '', gender: '', address: ''})
  const [pic,setPic]= useState(null)

  const fetchData=(e)=>{
    const {name,value,type,files}=e.target
    if(type==="file"){
  
  console.log(files[0])

      setPic(files[0]);
    } else {
      setRegData({...regData,[name]:value});
    }
  };

  const submitData=async(e)=>{
    e.preventDefault()
    alert("in submit")
  console.log(pic);
    const formData= new FormData();
    for (const key in regData){
      formData.append(key,regData[key]);
    }
    if (pic){
      formData.append("pic",pic);
    }
    for(let[key,value] of formData.entries())
{
  console.log(`${key}:`,value);
}
    const URL="http://localhost:4000/admin/trainerRegistration"

    try{

 const serverResponse= await axios.post(URL,formData)
 console.log( serverResponse.data.message);
 
 alert ( serverResponse.data.message)
 setRegData({
  email: '', password: '', name: '', phone: '', city: '',
    qualification: '', experience: '', gender: '', address: ''
 })
 setPic(null)
 fileInputRef.current.value=null;//it is use to clear the file field
}
catch(error){
console.log("error");

}}

  return (
    <>
      <Header />
      
      <section style={{
        background: "url('bg.jpg') no-repeat center center/cover",
        padding: "10px 20px",
        minHeight: "100vh",
      }}>
        <div className="container-fluid p-0">

      
          <div style={{ maxWidth: "700px", marginLeft: "0", marginRight: "auto" }}>

       

            <div 
  className="p-3 shadow-lg  "
  style={{
    backgroundColor: "transparent", // ya "rgba(255,255,255,0.1)" thoda transparency ke liye
    transition: "all 0.3s ease-in-out",
    transform: "translateY(0)",
    animation: "fadeInUp 0.8s ease forwards"
  }}
>

            <div className="text-center mb-4">
  <h2 
    className="fw-bold" 
    style={{ 
      color: "#fff",        // white color
      fontSize: "2.5rem",  // thoda bada size, adjust as needed
      letterSpacing: "1px", 
      animation: "fadeIn 1s ease forwards" 
    }}
  >
    Register Yourself
  </h2>
  <p 
    style={{ 
      color: "#fff",        // white color
      fontSize: "1.2rem"    // thoda bada paragraph text
    }}
  >
    Join Driving Mitra by filling the details below.
  </p>
</div>


              <form onSubmit={submitData}>
                {/* Email */}
                <div className="mb-3 form-floating">
                  <input type="email" name="email" className="form-control shadow-sm border-0" 
                         placeholder="Email" value={regData.email} onChange={fetchData} required />
                  <label>Email <FaEnvelope className="ms-1 text-primary"/></label>
                </div>

                {/* Password */}
                <div className="mb-3 form-floating">
                  <input type="password" name="password" className="form-control shadow-sm border-0" 
                         placeholder="Password" value={regData.password} onChange={fetchData} required />
                  <label>Password <FaLock className="ms-1 text-danger"/></label>
                </div>

                {/* Name */}
                <div className="mb-3 form-floating">
                  <input type="text" name="name" className="form-control shadow-sm border-0" 
                         placeholder="Full Name" value={regData.name} onChange={fetchData} required />
                  <label>Full Name <FaUser className="ms-1 text-success"/></label>
                </div>

                {/* Phone */}
                <div className="mb-3 form-floating">
                  <input type="tel" name="phone" className="form-control shadow-sm border-0" 
                         placeholder="Phone" value={regData.phone} onChange={fetchData} required />
                  <label>Phone <FaPhone className="ms-1 text-warning"/></label>
                </div>

                {/* City */}
                <div className="mb-3 form-floating">
                  <input type="text" name="city" className="form-control shadow-sm border-0" 
                         placeholder="City" value={regData.city} onChange={fetchData} required />
                  <label>City <FaCity className="ms-1 text-info"/></label>
                </div>

                
                <div className="mb-3 form-floating">
                  <input type="text" name="experience" className="form-control shadow-sm border-0" 
                         placeholder="Experience" value={regData.experience} onChange={fetchData} required />
                  <label>Experience (in years)</label>
                </div>  


                <div className="mb-3 form-floating">
  <input type="text" name="qualification" className="form-control" 
         placeholder="Qualification" value={regData.qualification} 
         onChange={fetchData} required />
  <label>Qualification</label>
</div>


                {/* Gender */}
                <div className="mb-3 form-floating">
                  <select name="gender" className="form-select shadow-sm border-0" value={regData.gender} onChange={fetchData} required>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  <label>Gender <FaTransgender className="ms-1 text-secondary"/></label>
                </div>

                {/* Profile Picture */}
                <div className="mb-3 form-floating">
                  <input type="file" name="pic" className="form-control shadow-sm border-0" onChange={fetchData} required ref={fileInputRef}/>
                  <label>Upload Profile Picture <FaFileUpload className="ms-1 text-primary"/></label>
                </div>

                {/* Address */}
                <div className="mb-4 form-floating">
                  <textarea name="address" className="form-control shadow-sm border-0" rows="3" 
                            placeholder="Address" value={regData.address} onChange={fetchData} required></textarea>
                  <label>Address <FaAddressBook className="ms-1 text-danger"/></label>
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-lg rounded-pill shadow-sm"
                          style={{
                            background: "linear-gradient(90deg, #18ec9bff, #58c7c7ff)",
                            color: "#fff",
                            border: "none",
                            transition: "all 0.3s ease",
                          }}>
                    Register Now 
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />

    
    </>
  )
}

export default TrainerRegistration;
