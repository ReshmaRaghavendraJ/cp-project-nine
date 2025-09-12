import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import '../index.css'; // Optional custom styles

export default function Viewcomplaints1() {
  const [complaintsList, setComplaintsList] = useState([]);
  const policid = sessionStorage.getItem('policid');
  const [policedetails, setPolicedetails] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [investigationsummary, setInvestigationsummary] = useState('');
  

  useEffect(() => {
    getpolice();
  }, []);

  function getpolice() {
    axios
      .get(`http://localhost:8080/getpolice/${policid}`)
      .then((res) => {
        setPolicedetails(res.data);
        const area = res.data?.area2?.areaid;
        if (area) {
          getcomplaints(area);
        } else {
          toast.error("Area ID not found in police data.");
        }
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function getcomplaints(area) {
    axios
      .get(`http://localhost:8080/getcomplaints/${area}`)
      .then((res) => {
        setComplaintsList(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  const handleOpenModal = (complaint) => {
    setSelectedComplaint(complaint);
    setInvestigationsummary(''); // Clear old summary
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setSelectedComplaint(null);
    setInvestigationsummary('');
    setShowModal(false);
  };

  function postsummary() {
    if (!investigationsummary.trim()) {
      toast.warning("Please enter a summary.");
      return;
    }

    const obj = { investigationsummary };

    axios
      .post(`http://localhost:8080/postsummary/${selectedComplaint.complaintid}/${policid}`, obj)
      .then((res) => {
        toast.success(res.data);
        handleCloseModal();
        getcomplaints(policedetails.area2.areaid); // Refresh list
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error updating summary");
      });
  }

  return (
    <>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>View Complaints</h1>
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
                <p><strong>Description:</strong> {item.description}</p>
                  <p><strong>Status:</strong> {item.status}</p>
                <button
                  onClick={() => handleOpenModal(item)}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 transition rounded-md text-white font-semibold text-sm mt-2"
                >
                  Update Investigation
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {showModal && selectedComplaint && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black bg-opacity-60 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-lg shadow-lg w-2/5 min-w-[300px]">
            <h2 className="text-xl font-bold text-red-500 text-center mb-4">Update Investigation</h2>
            <p><strong>Complaint ID:</strong> {selectedComplaint.complaintid}</p>
            <p><strong>Title:</strong> {selectedComplaint.title}</p>
        

            <label className="block mt-4 mb-2"><strong>Enter Summary:</strong></label>
            <textarea
              className="w-full border border-gray-300 rounded-md p-2"
              rows={4}
              placeholder="Enter Investigation Summary here..."
              value={investigationsummary}
              onChange={(e) => setInvestigationsummary(e.target.value)}
            ></textarea>

            <div className="flex justify-end mt-4">
              <button
                onClick={handleCloseModal}
                className="mr-2 px-4 py-2 bg-gray-300 hover:bg-gray-400 text-black rounded"
              >
                Cancel
              </button>
              <button
                onClick={postsummary}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
