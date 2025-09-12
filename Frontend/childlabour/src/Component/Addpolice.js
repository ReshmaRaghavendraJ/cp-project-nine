import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function AddPolice() {
  const [policename, setPolicename] = useState('');
  const [emailid, setEmailid] = useState('');
  const [password, setPassword] = useState('');
  const [policelist, setPolicelist] = useState([]);
  const [arealist, setArealist] = useState([]);
  const [selectedarea, setSelectedarea] = useState('');
  const [selectedstate, setSelectedstate] = useState('');
  const [statelist, setStatelist] = useState([]);
  const [citylist, setCitylist] = useState([]);
  const [selectedcity, setSelectedcity] = useState('');
  const [photo, setPhoto] = useState('');

  useEffect(() => {
    displayallstate();
    displayallpolice();
  }, []);

  useEffect(() => {
    if (selectedstate) {
      getcity();
    }
  }, [selectedstate]);

  useEffect(() => {
    if (selectedcity) {
      getarea();
    }
  }, [selectedcity]);

  function displayallstate() {
    axios.get("http://localhost:8080/displayallstate")
      .then((res) => setStatelist(res.data))
      .catch((err) => toast.error(err.response.data));
  }

  function getcity() {
    axios.get(`http://localhost:8080/getcity/${selectedstate}`)
      .then((res) => setCitylist(res.data))
      .catch((err) => toast.error(err.response.data));
  }

  function getarea() {
    axios.get(`http://localhost:8080/getarea/${selectedcity}`)
      .then((res) => setArealist(res.data))
      .catch((err) => toast.error(err.response.data));
  }

  function displayallpolice() {
    axios.get("http://localhost:8080/displayallpolice")
      .then((res) => setPolicelist(res.data))
      .catch((err) => toast.error(err.response.data));
  }

  function addpolicedetails(e) {
    e.preventDefault();
    const obj = { policename, selectedarea, emailid, password, photo };
    axios.post(`http://localhost:8080/addpolicedetails/${selectedarea}`, obj)
      .then((res) => {
        toast.success(res.data);
        displayallpolice();
        clearAll();
      })
      .catch((err) => toast.error(err.response.data));
  }

  function clearAll() {
    setPassword("");
    setSelectedcity("");
    setSelectedarea("");
    setPolicename("");
    setSelectedstate("");
    setEmailid("");
    setPhoto("");
  }

  const Image = (e) => {
    const file = e.target.files[0];
    setPhoto(file);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPhoto(reader.result);
    };
  };

  return (
    <div className="my-8 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Form Section */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 border border-blue-400">
          <h1 className="text-3xl font-semibold text-blue-700 mb-6 border-b pb-2 text-center">👮 Add Police Officer</h1>
          <form onSubmit={addpolicedetails} className="space-y-4">
            {/* State Dropdown */}
            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">State</label>
              <select
                value={selectedstate}
                onChange={(e) => setSelectedstate(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="">-- Choose State --</option>
                {statelist.map((item) => (
                  <option key={item.stateid} value={item.stateid}>
                    {item.statename}
                  </option>
                ))}
              </select>
            </div>

            {/* City Dropdown */}
            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">City</label>
              <select
                value={selectedcity}
                onChange={(e) => setSelectedcity(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="">-- Choose City --</option>
                {citylist.map((item) => (
                  <option key={item.cityid} value={item.cityid}>
                    {item.city}
                  </option>
                ))}
              </select>
            </div>

            {/* Area Dropdown */}
            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Area</label>
              <select
                value={selectedarea}
                onChange={(e) => setSelectedarea(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="">-- Choose Area --</option>
                {arealist.map((item) => (
                  <option key={item.areaid} value={item.areaid}>
                    {item.areaname}
                  </option>
                ))}
              </select>
            </div>

            {/* Inputs */}
            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Police Name</label>
              <input
                type="text"
                value={policename}
                onChange={(e) => setPolicename(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:ring-2 focus:ring-blue-600"
                placeholder="Enter police name"
                required
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Email ID</label>
              <input
                type="email"
                value={emailid}
                onChange={(e) => setEmailid(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:ring-2 focus:ring-blue-600"
                placeholder="Enter email"
                required
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:ring-2 focus:ring-blue-600"
                placeholder="Enter password"
                required
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={Image}
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
            >
              ➕ Add Police
            </button>
          </form>
        </div>

        {/* Cards Section */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 border border-gray-300 mt-8">
          <h2 className="text-2xl font-semibold text-blue-700 mb-4 border-b pb-2 text-center">📋 Police List</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {policelist.length > 0 ? (
              policelist.map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg shadow hover:shadow-lg transition"
                >
                  <img
                    src={item.photo}
                    alt="Police"
                    className="w-full h-48 object-cover rounded-md mb-4"
                  />
                  <div className="space-y-1 text-sm text-gray-800 dark:text-gray-100">
                    <p><span className="font-semibold">ID:</span> {item.policeid}</p>
                    <p><span className="font-semibold">State:</span> {item.area2?.city2?.state1?.statename}</p>
                    <p><span className="font-semibold">City:</span> {item.area2?.city2?.city}</p>
                    <p><span className="font-semibold">Area:</span> {item.area2?.areaname}</p>
                    <p><span className="font-semibold">Name:</span> {item.policename}</p>
                    <p><span className="font-semibold">Email:</span> {item.emailid}</p>
                    <p><span className="font-semibold">Password:</span> {item.password}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center col-span-3 text-gray-400">
                No police records found.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
