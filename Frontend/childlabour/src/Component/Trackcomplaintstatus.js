import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import '../index.css'; // Import custom styles
import { useNavigate } from "react-router-dom";

export default function Trackcomplaintstatus() {
  const [complaintsList, setComplaintsList] = useState([]);
  const usrid = sessionStorage.getItem('usrid');
  const navigate=useNavigate('');

  useEffect(() => {
    getComplaintsDetails();
  }, []);

  function getComplaintsDetails() {
    axios
      .get(`http://localhost:8080/getcomplaintsdetails/${usrid}`)
      .then((res) => {
        setComplaintsList(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Failed to fetch complaints");
      });
  }

  const handlenavigate=(complaintid)=>{
    navigate(`/Userdashboard/Postfeedback/${complaintid}`);
  }

  return (
    <>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>Track Complaint Status</h1>
      <div className="complaint-container">
        {complaintsList.length === 0 ? (
          <p>No complaints found.</p>
        ) : (
          complaintsList.map((item) => (
            <div className="complaint-card" key={item.complaintid}>
              <img
                src={item.photo || "https://via.placeholder.com/300x200.png?text=No+Image"}
                alt="Complaint"
                className="complaint-image"
              />
              <div className="complaint-details">
                <p><strong>Complaint ID:</strong> {item.complaintid}</p>
                <p><strong>Status:</strong> {item.status || "Pending"}</p>
                <p><strong>State:</strong> {item.area3?.city2?.state1?.statename}</p>
                <p><strong>City:</strong> {item.area3?.city2?.city}</p>
                <p><strong>Area:</strong> {item.area3?.areaname}</p>
                <p><strong>Child Name:</strong> {item.childname}</p>
                <p><strong>Age:</strong> {item.age}</p>
                <p><strong>Gender:</strong> {item.gender}</p>
                <p><strong>Title:</strong> {item.title}</p>
                <p><strong>Description:</strong> {item.description?.substring(0, 150)}...</p>
                  <p><strong>Status:</strong> {item.status}</p>
                    <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
              onClick={()=>handlenavigate(item.complaintid)}
            >
                Post Feedback
            </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
