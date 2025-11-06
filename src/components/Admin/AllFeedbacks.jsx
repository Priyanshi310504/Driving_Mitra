import axios from 'axios'
import { useState,useEffect,} from 'react'
import FeedbackDetails from './FeedbackDetails'
import AdminHeader from './AdminHeader'
import Footer from '../Footer'
function AllFeedbacks()
{
    const[Feedback,setFeedback]= useState([])
    const URL= "http://localhost:4000/admin/allFeedbacks"
    const fetchData = async()=>{
try{
const serverResponse = await axios.get(URL)
console.log(serverResponse);
setFeedback(serverResponse.data.feedbackDetails)
}
catch(error){
console.log(error);

}

    }
    useEffect(()=>{
        fetchData()
    },[])
    return(

        <>
        <AdminHeader/>
        <h1 style={{marginTop:"60px"}}className="text-center fw-bold text-dark ">Driving Mitra - Feedback Details</h1>
        <FeedbackDetails feedbackArray={Feedback} />

        
        <Footer/>
        </>
    )
}
export default AllFeedbacks