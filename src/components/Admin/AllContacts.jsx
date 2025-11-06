import axios from 'axios'
import { useState,useEffect } from 'react'
import ContactDetails from './ContactDetails'
import AdminHeader from './AdminHeader'
import Footer from '../Footer'
function AllContacts()
{
    const [Contact,setContact]=useState([])
    const URL = "http://localhost:4000/admin/allContacts"
    const fetchData=async()=>{
try{
const serverResponse=await axios.get(URL)
console.log(serverResponse);
setContact(serverResponse.data.contactDetails)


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
        <h1 style={{marginTop:"60px"}}className="text-center fw-bold text-dark ">Driving Mitra - Contact Details</h1>

<ContactDetails contactArray={Contact}/>
        <Footer/>

        </>
    )
}
export default AllContacts