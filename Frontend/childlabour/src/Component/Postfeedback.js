import axios from "axios";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function Postfeedback() {
  const [feedback, setFeedback] = useState("");
  const usrid = sessionStorage.getItem('usrid');
  const {complaintid}=useParams();

  const handleSubmit = () => {
    if (!feedback.trim()) {
      toast.warning("Please enter your feedback.");
      return;
    }

    axios
      .post(`http://localhost:8080/postfeedback/${usrid}/${complaintid}`, { feedback }) // Send as object
      .then((res) => {
        toast.success(res.data || "Thank you for your feedback!");
        setFeedback(""); // Clear textarea
      })
      .catch((err) => {
        toast.error(err.response?.data || "Something went wrong.");
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-xl w-full">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          We Value Your Feedback 💬
        </h1>
        <p className="text-center text-gray-600 mb-4">
          Help us improve by sharing your thoughts, suggestions, or concerns.
        </p>
        <textarea
          className="w-full border border-gray-300 rounded-md p-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={6}
          placeholder="Write your feedback here..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        ></textarea>
        <div className="flex justify-end mt-4">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition font-semibold shadow-md"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
