import { useState } from "react";
import Navbarss from "./Navbarss";
import { toast } from "react-toastify";
import axios from "axios";

export default function Register() {
  const [username, setUsername] = useState('');
  const [emailid, setEmailid] = useState('');
  const [password, setPassword] = useState('');

  function userregister(e) {
    e.preventDefault();
    const obj = { username, emailid, password };

    axios
      .post("http://localhost:8080/userregister", obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => toast.error(err.response.data));
  }

  function clearAll() {
    setUsername("");
    setEmailid("");
    setPassword("");
  }

  return (
    <>
      <Navbarss />
      <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-100 flex items-center justify-center px-4 py-10">
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden max-w-6xl w-full grid grid-cols-1 md:grid-cols-2">
          {/* Left Image Section */}
          <div className="hidden md:block">
            <img
              src="https://www.shutterstock.com/image-vector/world-day-against-child-labor-600nw-2462352545.jpg"
              alt="Child Support"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Form Section */}
          <div className="p-8 md:p-12">
            <h2 className="text-3xl font-bold text-green-700 text-center mb-6">
              User Registration
            </h2>
            <form onSubmit={userregister} className="space-y-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2 border border-green-400 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-1">Email</label>
                <input
                  type="email"
                  value={emailid}
                  onChange={(e) => setEmailid(e.target.value)}
                  className="w-full px-4 py-2 border border-green-400 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-green-400 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 bg-white"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition duration-300"
              >
                Register
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
