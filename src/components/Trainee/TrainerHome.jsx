import axios from 'axios'
import { useState,useEffect, } from 'react'
import TrainerHeader from './TrainerHeader.jsx'
 import "../../css/TrainerHome.css"; 
import { useNavigate } from "react-router-dom";
import {toast} from 'react-toastify'



function TrainerHome()
{

    const URL= "http://localhost:4000/trainee/trainerProfile"
    const navigate=useNavigate()

    const [profile ,setprofile]=  useState({name:"",city:"",gender:"",phone:"",address:"",pic:"",experience:"",qualification:""})

    const emailId= localStorage.getItem("emailKey")
const fetchData=async()=>{
        if(emailId === null)
        {
            navigate("/trainerLogin")

        }
        else{
          

    try{
        const params={"email":emailId}
      const serverResponse= await axios.get(URL,{params})
      console.log( serverResponse.data.profileData);
      setprofile(serverResponse.data.profileData)//to set value in profile object
      localStorage.setItem("trainee",JSON.stringify(serverResponse.data.profileData));
      
    }
    catch(err)
    {
        console.log("err");
        
    }
}
}
useEffect(()=>{
fetchData()
},[])
    return(
        <>
         <TrainerHeader/>
        <div className="container mt-5 pt-5">
        <div className="card shadow-lg border-0 rounded-4 p-4">
          <h2 className="trainer-dashboard-title text-center mb-4 text-primary">
  Welcome Trainee! 
</h2>


          <div className="row g-5 align-items-start">
            {/* Profile Picture Card */}
            <div className="col-md-4">
  <div className="card border-0 shadow-sm p-3 rounded-4 text-center d-flex flex-column align-items-center">
    <img
      src={`http://localhost:4000/profilePics/${profile.pic}`}
      alt="Trainer"
      className="rounded-circle mb-3"
      style={{
        width: "150px",
        height: "150px",
        objectFit: "cover",
        border: "4px solid #6c63ff"
      }}
    />
    <h4 className="fw-semibold mt-2">{profile.name}</h4>
    <p className="text-muted">{emailId}</p>
  </div>
</div>

            {/* Profile Information Card */}
            <div className="col-md-8">
              <div className="card border-0 shadow-sm p-4 rounded-4">
                <h5 className="mb-4 fw-bold text-secondary">Profile Information</h5>
                <div className="row mb-3">
                  <div className="col-sm-6"><strong>City:</strong> {profile.city}</div>
                  <div className="col-sm-6"><strong>Phone:</strong> {profile.phone}</div>
                </div>
                <div className="row mb-3">
                  <div className="col-sm-6"><strong>Gender:</strong> {profile.gender}</div>
                  <div className="col-sm-6"><strong>Experience:</strong> {profile.experience} </div>
                </div>
                <div className="row mb-3">
                  <div className="col-sm-6"><strong>Qualification:</strong> {profile.qualification}</div>
                  <div className="col-sm-6"><strong>Address:</strong> {profile.address}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TrainerHome;