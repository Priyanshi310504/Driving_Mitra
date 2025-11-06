import axios from 'axios'
import { useState,useEffect } from 'react'
import AdmissionDetails from './AdmissionDetails'
import AdminHeader from './AdminHeader'
import Footer from '../Footer'
function AllAdmissions()
{
    const [Admission,setAdmission]=useState([])
    const URL = "http://localhost:4000/admin/allAdmissions"
    const fetchData=async()=>{
try{
const serverResponse=await axios.get(URL)
console.log(serverResponse);
setAdmission(serverResponse.data.admissionDetails)
}
catch(error){
    console.log(error);
    

}
    }
    //use effect calling
    useEffect(()=>{
     fetchData()

    },[])//[]depedency array
    return(
        <>
        <AdminHeader/>
        <h1 style={{marginTop:"60px"}}className="text-center fw-bold text-dark ">Driving Mitra - Admission Details</h1>

<AdmissionDetails admissionArray={Admission}/>
        <Footer/>

        </>
    )
}
export default AllAdmissions