import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import Home from './Component/Home';
import About from './Component/About';
import Contact from './Component/Contact';
import Register from './Component/Register';
import Login from './Component/Login';
import Admindashboard from "./Component/Admindashboard";
import Addstates from "./Component/Addstates";
import { ToastContainer } from "react-toastify";
import Addcity from './Component/Addcity';
import Addarea from './Component/Addarea';
import Addpolice from './Component/Addpolice';
import Viewcomplaints from './Component/Viewcomplaints';
import Viewfeedback from './Component/Viewfeedback';
import Policedashboard from "./Component/Policedashboard";
import Viewcomplaints1 from "./Component/Viewcomplaints1";
import Updateinvestigationstatus from "./Component/Updateinvestigationstatus";
import Chatwithuser from "./Component/Chatwithuser";
import Userdashboard from "./Component/Userdashboard";
import Reportchildlabour from "./Component/Reportchildlabour";
import Receivechat from "./Component/Receivechat";
import Trackcomplaintstatus from "./Component/Trackcomplaintstatus";
import Postfeedback from "./Component/Postfeedback";


export default function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
         <Route path="/About" element={<About/>}/>
          <Route path="/Register" element={<Register/>}/>
           <Route path="/Login" element={<Login/>}/>
             <Route path="/Contact" element={<Contact/>}/>

             <Route path="Admindashboard" element={<Admindashboard/>}>
              <Route path="Addstates" element={<Addstates/>}/>
              <Route path="Addcity" element={<Addcity/>}/>
              <Route path="Addarea" element={<Addarea/>}/>
              <Route path="Addpolice" element={<Addpolice/>}/>
              <Route path="Viewcomplaints" element={<Viewcomplaints/>}/>
              <Route path="Viewfeedback" element={<Viewfeedback/>}/>
             </Route>

              <Route path="Policedashboard" element={<Policedashboard/>}>
              <Route path="Viewcomplaints1" element={<Viewcomplaints1/>}/>
              <Route path="Chatwithuser" element={<Chatwithuser/>}/>
              <Route path="Viewfeedback" element={<Viewfeedback/>}/>
              </Route>


              <Route path="Userdashboard" element={<Userdashboard/>}>
              <Route path="Reportchildlabour" element={<Reportchildlabour/>}/>
              <Route path="Trackcomplaintstatus" element={<Trackcomplaintstatus/>}/>
              <Route path="Receivechat" element={<Receivechat/>}/>
              <Route path="/Userdashboard/Postfeedback/:complaintid" element={<Postfeedback/>}/>
               </Route>
      </Routes>
    </Router>
    <ToastContainer/>
    </>
  )
}
