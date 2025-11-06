import axios from 'axios'
import { useState,useEffect } from 'react'
import InstructorDetails from './Instructordetails'
import AdminHeader from './AdminHeader'
import Footer from '../Footer'
function AllInstructors()
{
    const [Instructor,setInstructor]=useState([])
    const URL = "http://localhost:4000/admin/allInstructors"
    const fetchData=async()=>{
try{
const serverResponse=await axios.get(URL)
console.log(serverResponse);
setInstructor(serverResponse.data.instructorDetails)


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
        <h1 style={{marginTop:"60px"}}className="text-center fw-bold text-dark ">Driving Mitra - Instructor Details</h1>

<InstructorDetails instructorArray={Instructor}/>
        <Footer/>

        </>
    )
}
export default AllInstructors