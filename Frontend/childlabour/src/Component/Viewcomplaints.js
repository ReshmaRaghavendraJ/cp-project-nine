import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import '../index.css'; // Optional: custom styles

export default function Viewcomplaints() {
  const [complaintsList, setComplaintsList] = useState([]);

  useEffect(() => {
    displayAllComplaints();
  }, []);

  function displayAllComplaints() {
    axios
      .get("http://localhost:8080/displayallcomplaints")
      .then((res) => {
        setComplaintsList(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching complaints");
      });
  }

  return (
    <>
      <h1>View Complaints</h1>
      <div className="complaint-container">
        {complaintsList.length === 0 ? (
          <p>No complaints found.</p>
        ) : (
          complaintsList.map((item) => (
            <div className="complaint-card" key={item.complaintid}>
              <img
                src={item.photo}
                alt="Complaint"
                className="complaint-image"
              />
              <div className="complaint-details">
                <p><strong>Complaint ID:</strong> {item.complaintid}</p>
                <p><strong>State:</strong> {item.area3?.city2?.state1?.statename}</p>
                <p><strong>City:</strong> {item.area3?.city2?.city}</p>
                <p><strong>Area:</strong> {item.area3?.areaname}</p>
                <p><strong>Child Name:</strong> {item.childname}</p>
                <p><strong>Age:</strong> {item.age}</p>
                <p><strong>Gender:</strong> {item.gender}</p>
                <p><strong>Title:</strong> {item.title}</p>
                <p><strong>Description:</strong> {item.description}</p>
                  <p><strong>Status:</strong> {item.status}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
