import { BrowserRouter, Routes, Route, } from "react-router-dom";
import App from './App.jsx';
import AboutUs from './components/AboutUs.jsx';
import ContactUs from './components/ContactUs.jsx';
import Facilities from './components/Facilities.jsx';
import FeedBack from './components/Trainee/Feedback.jsx';
import AllContacts from "./components/Admin/AllContacts.jsx";
import AllFeedbacks from "./components/Admin/AllFeedbacks.jsx";
import AllInstructors from "./components/Admin/AllInstructors.jsx";
import TrainerRegistration from "./components/Trainee/TrainerRegistration.jsx";
import AdminLogin from "./components/Admin/AdminLogin.jsx";
import TrainerLogin from "./components/Trainee/TrainerLogin.jsx";
import TrainerHome from "./components/Trainee/TrainerHome.jsx";
import AdminHome from "./components/Admin/AdminHome.jsx"
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ViewCourses from "./components/Admin/ViewCourses.jsx";
import AddCourse from "./components/Admin/AddCourse.jsx";
import AdmissionForm from "./components/Trainee/AdmissionForm.jsx";
import TrainerEditProfile from "./components/Trainee/TrainerEditProfile.jsx";
import AllAdmissions from "./components/Admin/AllAdmissions.jsx";
import InstructorRegistration from "./components/Admin/InstructorRegistration.jsx"
import Admission from"./components/Admission.jsx"
import TrafficSignals from "./components/TrafficSignals.jsx";
import DrivingRules from "./components/DrivingRules.jsx"


function PathMapper() {
  return (
    <>
   <ToastContainer/>
    <BrowserRouter>
      <Routes>
        {/* Homepage */}
        <Route path="/" element={<App />} />

        {/* Other pages (all lowercase to match Header.jsx) */}
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/feedback" element={<FeedBack />} />
        <Route path="/allContacts" element={<AllContacts />} />
        <Route path="/allFeedbacks" element={<AllFeedbacks />} />
        <Route path="/allInstructors" element={<AllInstructors />} />
        <Route path="/trainerRegistration" element={<TrainerRegistration />} />
        <Route path="/adminLogin" element={<AdminLogin />} />
        <Route path="/trainerLogin" element={<TrainerLogin />} />
        <Route path="/trainerHome" element={<TrainerHome />} />
       <Route path="/adminHome" element={<AdminHome />} /> 
       <Route path="/viewCourses" element={<ViewCourses/>} /> 
       <Route path="/addCourse" element={<AddCourse/>} /> 
       <Route path="/admissionForm" element={<AdmissionForm/>} /> 
       <Route path="/trainerEditProfile" element={<TrainerEditProfile/>} /> 
       <Route path="/alladmissions" element={<AllAdmissions/>} /> 
       <Route path="/instructorRegistration" element={<InstructorRegistration />} />
       <Route path="/admission" element={<Admission />} />
       <Route path="/drivingRules" element={<DrivingRules />} />
       <Route path="/trafficSignals" element={<TrafficSignals />} />






       
       

      

      






       
      

        
        








      </Routes>
    </BrowserRouter>
     </>
  );
}

export default PathMapper;    