import { Link, useNavigate } from "react-router-dom";
import Navbarss from "./Navbarss";
import back from '../Component/back.jpg';
import { useState } from "react";
import axios from 'axios';
import {toast} from 'react-toastify';

export default function Login() {
  const [emailid, setEmailid] = useState('');
  const [password, setPassword] = useState('');
  const users = ["Admin", "User", "Police"];
  const[selecteduser,setSelecteduser]=useState('');
  const navigate=useNavigate();


  function handlelogincheck(e)
  {
    e.preventDefault();
      if(selecteduser==="Admin" || selecteduser==="admin")
      {
          axios
          .get(`http://localhost:8080/adminlogincheck/${emailid}/${password}`)
          .then((res)=>{
            sessionStorage.setItem('admid',res.data.adminid);
            toast.success(res.data);
            navigate('/Admindashboard');
          })
          .catch((err)=>{
            toast.error(err.response.data);
          });
      }
       if(selecteduser==="User" || selecteduser==="user")
      {
          axios
          .get(`http://localhost:8080/userlogincheck/${emailid}/${password}`)
          .then((res)=>{
            sessionStorage.setItem('usrid',res.data.userid);
            toast.success(res.data);
            navigate('/Userdashboard');
          })
          .catch((err)=>{
            toast.error(err.response.data);
          });
      }
      if(selecteduser==="Police" || selecteduser==="police")
      {
          axios
          .get(`http://localhost:8080/policelogincheck/${emailid}/${password}`)
          .then((res)=>{
            sessionStorage.setItem('policid',res.data.policeid);
            toast.success(res.data);
            navigate('/Policedashboard');
          })
          .catch((err)=>{
            toast.error(err.response.data);
          });
      }
  }

  return (
    <>
      <Navbarss />
      <div className="flex min-h-screen bg-gradient-to-r from-sky-100 to-blue-200 items-center justify-center">
        <div className="flex flex-col lg:flex-row w-full max-w-full shadow-2xl  overflow-hidden bg-white">
          {/* Left image section */}
          <div className="hidden lg:block w-1/2">
            <img
              src={back}
              alt="Login Visual"
              className="object-cover w-full h-full"
            />
          </div>

          {/* Right form section */}
          <div className="w-full lg:w-1/2 p-8 md:p-16">
            <h2 className="text-4xl font-bold text-center text-blue-700 mb-6">Welcome Back</h2>
            <p className="text-center text-gray-500 mb-8">Please login to your account</p>

            <form className="space-y-6">
              {/* User type select */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">Select User Type</label>
                <select value={selecteduser} onChange={(e)=>setSelecteduser(e.target.value)}
                  className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
                >
                  <option value={0}>-- Select Options --</option>
                  {users.map((user) => (
                    <option key={user}>{user}</option>
                  ))}
                </select>
              </div>

              {/* Email input */}
              <div>
                <label htmlFor="username" className="block text-gray-700 font-medium mb-2">Email</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={emailid}
                  onChange={(e) => setEmailid(e.target.value)}
                  className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="you@example.com"
                  autoComplete="off"
                />
              </div>

              {/* Password input */}
              <div>
                <label htmlFor="password" className="block text-gray-700 font-medium mb-2">Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  name="password"
                  className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter your password"
                  autoComplete="off"
                />
              </div>

              {/* Login button */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md py-3 transition duration-300"
              onClick={handlelogincheck}
              >
                Login
              </button>

              {/* Sign up link */}
              <div className="text-center mt-4">
                <span className="text-gray-600">Don’t have an account? </span>
                <Link to="/" className="text-blue-600 hover:underline font-semibold">
                  Sign up here
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
