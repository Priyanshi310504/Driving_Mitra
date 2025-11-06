import Swal from 'sweetalert2';
import axios from 'axios';
import { useState,useRef } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaCity, FaGraduationCap, FaTransgender, FaFileUpload, FaAddressBook, FaLock } from 'react-icons/fa';
import 'bootstrap-icons/font/bootstrap-icons.css';
import AdminHeader from './AdminHeader';
import Footer from '../Footer';


const InstructorRegistration = () => {

  const fileInputRef= useRef(null);
  const [regData, setRegData] = useState({
    email: '', password: '', name: '', phone: '', city: '',
    qualification: '', experience: '', gender: '', address: ''
  })
  const [pic,setPic]= useState(null)

  
  const fetchData=(e)=>{
    const {name,value,type,files}=e.target

    if(type==="file"){
      console.log(files[0])
      setPic(files[0]);
    }
    else{
      setRegData({...regData,[name]:value});
    }
  };

  const submitData=async(e)=>
  {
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
    for(let[key,value] of formData.entries()){
      console.log(`${key}:`,value);
    }

    const URL = "http://localhost:4000/admin/instructorRegistration";

    try{
      const serverResponse= await axios.post(URL,formData)
      console.log( serverResponse.data.message);
      alert ( serverResponse.data.message)
      setRegData({
        email: '', password: '', name: '', phone: '', city: '',
        qualification: '', experience: '', gender: '', address: ''
      })
      setPic(null)
      fileInputRef.current.value=null;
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
          backgroundImage: "url('/bg4.avif')",  // 👈 background from public
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          padding: "60px 20px",
          minHeight: "100vh" 
        }}
      >
        <div 
          style={{
            marginTop:"10px",
            backgroundColor: "rgba(255,255,255,0.9)", 
            borderRadius: "16px",
            padding: "20px",
            maxWidth: "800px",
            margin: "0 auto",
            // boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
          }}
        >
          <div className="text-center mb-4">
            <h2 className="fw-bold text-dark">ADD TRAINER</h2>
            <p className="text-muted mb-0">Join Driving Mithra by filling the details below.</p>
          </div>

          <form onSubmit={submitData} >
            {/* Email */}
            <div className="mb-3">
              <label className="form-label">Email</label>
              <div className="input-group">
                <span className="input-group-text"><FaEnvelope /></span>
                <input type="email" name="email" className="form-control" value={regData.email} onChange={fetchData} required />
              </div>
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label">Password</label>
              <div className="input-group">
                <span className="input-group-text"><FaLock /></span>
                <input type="password" name="password" className="form-control" value={regData.password} onChange={fetchData} required />
              </div>
            </div>

            {/* Name */}
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <div className="input-group">
                <span className="input-group-text"><FaUser /></span>
                <input type="text" name="name" className="form-control" value={regData.name} onChange={fetchData} required />
              </div>
            </div>

            {/* Phone */}
            <div className="mb-3">
              <label className="form-label">Phone</label>
              <div className="input-group">
                <span className="input-group-text"><FaPhone /></span>
                <input type="tel" name="phone" className="form-control" value={regData.phone} onChange={fetchData} required />
              </div>
            </div>

            {/* City */}
            <div className="mb-3">
              <label className="form-label">City</label>
              <div className="input-group">
                <span className="input-group-text"><FaCity /></span>
                <input type="text" name="city" className="form-control" value={regData.city} onChange={fetchData} required />
              </div>
            </div>

            {/* Qualification */}
            <div className="mb-3">
              <label className="form-label">Qualification</label>
              <div className="input-group">
                <span className="input-group-text"><FaGraduationCap /></span>
                <input type="text" name="qualification" className="form-control" value={regData.qualification} onChange={fetchData} required />
              </div>
            </div>

            {/* Experience */}
            <div className="mb-3">
              <label className="form-label">Experience (in years)</label>
              <input type="text" name="experience" className="form-control" value={regData.experience} onChange={fetchData} required />
            </div>

            {/* Gender */}
            <div className="mb-3">
              <label className="form-label">Gender</label>
              <div className="input-group">
                <span className="input-group-text"><FaTransgender /></span>
                <select name="gender" className="form-select" value={regData.gender} onChange={fetchData} required>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Profile Picture */}
            <div className="mb-3">
              <label className="form-label">Upload Profile Picture</label>
              <div className="input-group">
                <span className="input-group-text"><FaFileUpload /></span>
                <input type="file" name="pic" className="form-control" onChange={fetchData} required ref ={fileInputRef}/>
              </div>
            </div>

            {/* Address */}
            <div className="mb-4">
              <label className="form-label">Address</label>
              <div className="input-group">
                <span className="input-group-text"><FaAddressBook /></span>
                <textarea name="address" className="form-control" rows="3" value={regData.address} onChange={fetchData} required></textarea>
              </div>
            </div>

            {/* Submit Button */}
            <div className="d-grid">
              <button type="submit" className="btn btn-primary btn-lg rounded-pill shadow-sm">
                Register Now
              </button>
            </div>
          </form>

        </div>
      </section>
      <Footer />
    </>
  );
};

export default InstructorRegistration;
