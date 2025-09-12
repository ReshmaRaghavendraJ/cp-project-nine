import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import '../index.css'; // Keep your custom styles

export default function Viewfeedback() {
  const [feedbackList, setFeedbackList] = useState([]);

  useEffect(() => {
    displayAllFeedback();
  }, []);

  function displayAllFeedback() /* Display All Feedback */
  {
    axios
      .get("http://localhost:8080/displayallfeedback")
      .then((res) => {
        setFeedbackList(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data );
      });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 py-10 px-4">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-10">📋 All Feedbacks</h1>

      {feedbackList.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No feedbacks found.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {feedbackList.map((item) => (
            <div
              key={item.feedbackid}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300"
            >
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                Feedback ID: <span className="text-red-600">{item.feedbackid}</span>
              </h2>

              <div className="mb-2">
                <p className="text-gray-700">
                  <strong>Complaint Title:</strong>{" "}
                         <span className="text-red-500 font-bold">{item.complaints4?.title}</span>
                </p>
              </div>

              <div className="mb-2">
                <p className="text-gray-700">
                  <strong>Complaint Description:</strong>{" "}
                  <span className="text-red-500 font-bold">
                  {item.complaints4?.description}</span>
                </p>
              </div>

              <div className="bg-blue-50 p-3 rounded-md mt-4 border-l-4 border-blue-500">
                <p className="text-gray-800">
                  <strong>Feedback:</strong><br />
                  <span className="italic text-green-600 font-bold">{item.feedback}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
