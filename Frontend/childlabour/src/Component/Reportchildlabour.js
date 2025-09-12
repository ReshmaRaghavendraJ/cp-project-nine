import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Reportchildlabour() {
  const [childName, setChildName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const  [photo,setPhoto]=useState('');

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [areas, setAreas] = useState([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedArea, setSelectedArea] = useState("");

  const userId = sessionStorage.getItem("usrid");

  // Load states on mount
  useEffect(() => {
    axios
      .get("http://localhost:8080/displayallstate")
      .then((res) => setStates(res.data))
      .catch((err) => toast.error(err?.response?.data || "Failed to load states"));
  }, []);

  // Load cities when state changes
  useEffect(() => {
    if (selectedState) {
      axios
        .get(`http://localhost:8080/getcity/${selectedState}`)
        .then((res) => setCities(res.data))
        .catch((err) => toast.error(err?.response?.data || "Failed to load cities"));
    }
  }, [selectedState]);

  // Load areas when city changes
  useEffect(() => {
    if (selectedCity) {
      axios
        .get(`http://localhost:8080/getarea/${selectedCity}`)
        .then((res) => setAreas(res.data))
        .catch((err) => toast.error(err?.response?.data || "Failed to load areas"));
    }
  }, [selectedCity]);

  // Handle form submission
  const addComplaint = (e) => {
    e.preventDefault();

    if (!selectedArea) {
      toast.error("Please select an area");
      return;
    }

    const data = {
      childname: childName,
      age,
      gender,
      title,
      description,
      photo
    };

    axios
      .post(`http://localhost:8080/addcomplaints/${selectedArea}/${userId}`, data)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => toast.error(err?.response?.data || "Failed to submit complaint"));
  };

  // Reset all form fields
  const clearAll = () => {
    setChildName("");
    setAge("");
    setGender("");
    setTitle("");
    setDescription("");
    setSelectedState("");
    setSelectedCity("");
    setSelectedArea("");
    setCities([]);
    setAreas([]);
    setPhoto('');
  };


  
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
    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 border border-blue-400">
      <h1 className="text-3xl font-semibold text-blue-700 mb-6 border-b pb-2 text-center">
        👮 Report Child Labour
      </h1>

      <form className="space-y-4" onSubmit={addComplaint}>
        {/* State Dropdown */}
        <div>
          <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">State</label>
          <select
            value={selectedState}
            onChange={(e) => {
              setSelectedState(e.target.value);
              setSelectedCity("");
              setSelectedArea("");
              setCities([]);
              setAreas([]);
            }}
            className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            required
          >
            <option value="">-- Choose State --</option>
            {states.map((item) => (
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
            value={selectedCity}
            onChange={(e) => {
              setSelectedCity(e.target.value);
              setSelectedArea("");
              setAreas([]);
            }}
            className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            required
          >
            <option value="">-- Choose City --</option>
            {cities.map((item) => (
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
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            required
          >
            <option value="">-- Choose Area --</option>
            {areas.map((item) => (
              <option key={item.areaid} value={item.areaid}>
                {item.areaname}
              </option>
            ))}
          </select>
        </div>

        {/* Child Name */}
        <div>
          <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Child Name</label>
          <input
            type="text"
            value={childName}
            onChange={(e) => setChildName(e.target.value)}
            className="w-full border border-gray-300 rounded-md py-2 px-3 focus:ring-2 focus:ring-blue-600"
            placeholder="Enter Child Name"
            required
          />
        </div>

        {/* Age */}
        <div>
          <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Age</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full border border-gray-300 rounded-md py-2 px-3 focus:ring-2 focus:ring-blue-600"
            placeholder="Enter Age"
            required
            min="1"
          />
        </div>

        {/* Gender */}
        <div>
          <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Gender</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full border border-gray-300 rounded-md py-2 px-3 focus:ring-2 focus:ring-blue-600"
            required
          >
            <option value="">-- Select Gender --</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Title */}
        <div>
          <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-md py-2 px-3 focus:ring-2 focus:ring-blue-600"
            placeholder="Enter Title"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 rounded-md py-2 px-3 focus:ring-2 focus:ring-blue-600"
            rows={4}
            placeholder="Enter Description"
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

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Post Complaint
        </button>
      </form>
    </div>
  );
}
