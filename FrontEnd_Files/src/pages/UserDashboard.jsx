// src/pages/UserDashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UserDashboard.css';

// ---------------- SIMPLE PACKAGE TRACKER ----------------
const PackageTracker = ({ status, expectedDelivery, lastUpdate }) => {
  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-sm">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Status:{" "}
          <span className="text-blue-600">
            {status || "Not Available"}
          </span>
        </h2>

        {expectedDelivery && (
          <p className="text-sm text-gray-600 mt-2">
            Expected Delivery:{" "}
            <span className="font-medium text-green-600">{expectedDelivery}</span>
          </p>
        )}

        {lastUpdate && (
          <p className="text-sm text-gray-500 mt-2">{lastUpdate}</p>
        )}
      </div>
    </div>
  );
};
// ---------------- END PACKAGE TRACKER ----------------

const UserDashboard = () => {
  const [trackingId, setTrackingId] = useState('');
  const [trackedParcel, setTrackedParcel] = useState(null);
  const [allParcels, setAllParcels] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [selectedTrackingId, setSelectedTrackingId] = useState(null);
  const [feedbackText, setFeedbackText] = useState('');

  const email = localStorage.getItem("userEmail");
  const password = localStorage.getItem("userPassword");

  const fetchParcels = () => {
    axios
      .get(`http://localhost:8080/api/parcels/users/parcels?email=${email}&password=${password}`)
      .then((res) => setAllParcels(res.data))
      .catch(() => console.error("Failed to fetch parcels"));
  };

  useEffect(() => {
    if (email && password) {
      fetchParcels();
    }
  }, [email, password]);

  const handleTrack = () => {
    if (!trackingId) return;
    axios
      .get(`http://localhost:8080/api/parcels/track/${trackingId}?email=${email}&password=${password}`)
      .then((res) => setTrackedParcel(res.data))
      .catch(() => {
        alert("Parcel not found or access denied");
        setTrackedParcel(null);
      });
  };

  const clearTracking = () => {
    setTrackedParcel(null);
    setTrackingId('');
  };

  const viewHistory = () => {
    axios
      .get(`http://localhost:8080/api/parcels/users/history?email=${email}&password=${password}`)
      .then((res) => {
        setAllParcels(res.data);
        setShowHistory(true);
      })
      .catch(() => console.error("Failed to fetch history"));
  };

  const backToAll = () => {
    fetchParcels();
    setShowHistory(false);
  };

  const openFeedbackModal = (trackingId) => {
    setSelectedTrackingId(trackingId);
    setFeedbackText('');
    setShowFeedbackModal(true);
  };

  const submitFeedback = () => {
    if (!feedbackText.trim()) {
      alert("Please write feedback before submitting.");
      return;
    }

    axios.post(
      `http://localhost:8080/api/parcels/users/${selectedTrackingId}/feedback?email=${email}&password=${password}`,
      { feedback: feedbackText }
    )
      .then(() => {
        alert("Feedback submitted successfully!");
        setShowFeedbackModal(false);
        fetchParcels();
      })
      .catch(() => alert("Failed to submit feedback"));
  };

  return (
    <div className="user-dashboard">
      <div className="dashboard-header">
        <h2>Welcome, {email}</h2>

        {!showHistory ? (
          <button className="history-btn" onClick={viewHistory} title="View History">
            View History
          </button>
        ) : (
          <button className="history-btn" onClick={backToAll} title="Back to All Parcels">
            ⬅
          </button>
        )}
      </div>

      {/* Tracking Search */}
      <div className="tracking-bar">
        <input
          type="text"
          placeholder="Enter Tracking ID"
          value={trackingId}
          onChange={(e) => setTrackingId(e.target.value)}
        />
        <button onClick={handleTrack}>Search</button>
        {trackedParcel && (
          <button className="clear-btn" onClick={clearTracking}>Show All</button>
        )}
      </div>

      {/* Tracked Parcel View with Simple Package Tracker */}
      {trackedParcel ? (
        <div className="tracked-parcel">
          <h3>Tracked Parcel:</h3>
          <p><strong>Tracking ID:</strong> {trackedParcel.trackingId}</p>

          <PackageTracker
            status={trackedParcel.status}
            lastUpdate={`Last updated: ${new Date(trackedParcel.updatedAt || trackedParcel.createdAt).toLocaleString()}`}
          />

          <p><strong>Sender:</strong> {trackedParcel.senderName} ({trackedParcel.senderEmail}, {trackedParcel.senderPhone})</p>
          <p><strong>Recipient:</strong> {trackedParcel.recipientName} ({trackedParcel.recipientEmail}, {trackedParcel.recipientPhone})</p>
          <p><strong>Addresses:</strong> {trackedParcel.senderAddress} ➝ {trackedParcel.recipientAddress}</p>
          <p><strong>Cost:</strong> ₹{trackedParcel.itemCost}</p>
          <p><strong>Fragile:</strong> {trackedParcel.fragile ? "Yes" : "No"}</p>
          <p><strong>Description:</strong> {trackedParcel.description}</p>
        </div>
      ) : (
        <div className="all-parcels">
          <h3>{showHistory ? "Delivered Parcels (History)" : "All Parcels Sent to You"}:</h3>
          {allParcels.length === 0 ? (
            <p>No parcels found.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Tracking ID</th>
                  <th>Status</th>
                  <th>Sender</th>
                  <th>Description</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {allParcels.map((parcel) => (
                  <tr key={parcel.id}>
                    <td>{parcel.trackingId}</td>
                    <td>{parcel.status}</td>
                    <td>{parcel.senderName}</td>
                    <td>{parcel.description}</td>
                    <td>
                      {parcel.status === "Delivered" && !parcel.feedback && !showHistory && (
                        <button onClick={() => openFeedbackModal(parcel.trackingId)}>Send Feedback</button>
                      )}
                      {parcel.status === "Delivered" && parcel.feedback && "✅ Feedback Sent"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Feedback Modal */}
      {showFeedbackModal && (
        <div className="modal-overlay" onClick={() => setShowFeedbackModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>💬 Send Feedback</h3>
            <textarea
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="Write your feedback here..."
            ></textarea>
            <div className="modal-actions">
              <button onClick={submitFeedback}>Send</button>
              <button onClick={() => setShowFeedbackModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
