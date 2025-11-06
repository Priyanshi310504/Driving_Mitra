

import TrainerHeader from "./TrainerHeader.jsx"
import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {toast} from 'react-toastify'

function TrainerEditProfile()
{
const storedData=JSON.parse(localStorage.getItem("trainee"))


    const URL= "http://localhost:4000/trainee/editProfile"
   const navigate=useNavigate()
    const [oldData,setOldData]=useState({
        name:storedData.name,
        city:storedData.city,
        address:storedData.address,
        phone:storedData.phone,
        experience:storedData.experience,
        qualification:storedData.qualification
    })
    const emailId=localStorage.getItem("emailKey")
    const getData=(e)=>{
        setOldData({...oldData,[e.target.name]:e.target.value})
     }
     const submitData=async(e)=>
     {
        e.preventDefault()
try{
        const params={"email":emailId}
        const serverResponse= await axios.put(URL,oldData,{params})
        console.log(serverResponse);
        const serverMsg=serverResponse.data.updateStatus.acknowledged
        console.log(serverMsg);
        if (serverMsg === true)
           // alert("profile updated successfully")
 navigate("/trainerHome")
        
    }
    catch(error)
    {
        console.log("error");
    } 
}

    // const fetchData=async()=>{
    //     // toast.success("Unathorized Access ");
    //     if(emailId === null)
    //     {
    //         navigate("/trainerLogin")
    //     }
    // }

    return(
        
<>
  <TrainerHeader />
  <div  style={{
          backgroundColor: "#5465c0ff",
          padding: "30px 20px 80px",
          minHeight: "100vh"
        }}className="container mt-5 pt-5">
    <div className="card shadow-lg border-0 rounded-4 p-4">
      <h2 className="text-center mb-4 text-primary">Edit Your Profile</h2>

      <form onSubmit={submitData}>
        <div className="row g-4">
          <div className="col-md-6">
            <label className="fw-semibold mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={oldData.name}
              onChange={getData}
              required
              className="form-control rounded-3 shadow-sm"
            />
          </div>

          <div className="col-md-6">
            <label className="fw-semibold mb-1">City</label>
            <input
              type="text"
              name="city"
              value={oldData.city}
              onChange={getData}
              required
              className="form-control rounded-3 shadow-sm"
            />
          </div>

          <div className="col-md-6">
            <label className="fw-semibold mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              value={oldData.phone}
              onChange={getData}
              required
              className="form-control rounded-3 shadow-sm"
            />
          </div>

          <div className="col-md-6">
            <label className="fw-semibold mb-1">Qualification</label>
            <input
              type="text"
              name="qualification"
              value={oldData.qualification}
              onChange={getData}
              required
              className="form-control rounded-3 shadow-sm"
            />
          </div>

          <div className="col-md-6">
            <label className="fw-semibold mb-1">Experience</label>
            <input
              type="text"
              name="experience"
              value={oldData.experience}
              onChange={getData}
              required
              className="form-control rounded-3 shadow-sm"
            />
          </div>

          <div className="col-md-12">
            <label className="fw-semibold mb-1">Address</label>
            <textarea
              name="address"
              value={oldData.address}
              onChange={getData}
              required
              className="form-control rounded-3 shadow-sm"
              rows="3"
            />
          </div>
        </div>

        <div className="text-center mt-4">
          <button className="btn btn-primary px-4 py-2 rounded-3 shadow-sm">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  </div>
</>

    )
}
export default TrainerEditProfile





















    //     <h1>Edit Your Profile!</h1>
    //     <div className="w-25 mx-auto">
    //         <form onSubmit={submitData}>
    //    <h2>Name:<input type="text" name="name" value={oldData.name} onChange={getData} required className="form-control"/></h2>
    //    <h2>City:<input type="text" name="city" value={oldData.city} onChange={getData} required className="form-control"/></h2>
    //    <h2>Phone:<input type="tel" name="phone" value={oldData.phone} onChange={getData} required className="form-control"/></h2>
    //    <h2>Address:<textarea name="address" value={oldData.address} onChange={getData} required className="form-control"/></h2>
    //    <h2>Qualification:<input type="text" name="qualification" value={oldData.qualification} onChange={getData} required className="form-control"/></h2>
    //    <h2>Experience:<input type="text" name="experience" value={oldData.experience} onChange={getData} required className="form-control"/></h2>

    //    {/* <h2>Profile Picture:{profile.pic}</h2> */}
    //    {/* <img src={`http://localhost:3000/profilePics/${oldData.pic}`} alt=""/> */}
        
    //     <div className="text-center">
    //         <button className="btn btn-danger">Edit Profile</button>
    //     </div>
       