// src/pages/ParcelManager.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './UserManager.css';

const ParcelManager = () => {
  const [parcels, setParcels] = useState([]);
  const [feedbackModal, setFeedbackModal] = useState({ open: false, text: '' });
  const navigate = useNavigate();

  useEffect(() => {
    fetchParcels();
  }, []);

  const fetchParcels = () => {
    axios.get('http://localhost:8080/api/parcels/admin/all?email=22b01a1266@svecw.edu.in&password=SVECW@2022')
      .then((res) => setParcels(res.data))
      .catch((err) => console.error(err));
  };

  const deleteParcel = (id) => {
    if (window.confirm("Are you sure you want to delete this parcel?")) {
      axios.delete(`http://localhost:8080/api/parcels/admin/delete/${id}?email=22b01a1266@svecw.edu.in&password=SVECW@2022`)
        .then(() => setParcels(parcels.filter(p => p.id !== id)))
        .catch((err) => console.error(err));
    }
  };

  const openFeedback = (feedback) => {
    let feedbackText = feedback;
    try {
      // Parse if it looks like JSON
      const parsed = JSON.parse(feedback);
      if (parsed.feedback) feedbackText = parsed.feedback;
    } catch (e) {
      // If parsing fails, just use original
    }
    setFeedbackModal({ open: true, text: feedbackText || "No feedback provided." });
  };

  const closeFeedback = () => {
    setFeedbackModal({ open: false, text: '' });
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Manage Parcels</h1>
        <button 
          className="create-user-btn" 
          onClick={() => navigate('/admin/create-parcel')}
        >
          + Create Parcel
        </button>
      </div>

      <div className="users-section">
        <div className="section-header">
          <h2 className="section-title">All Parcels</h2>
          <p className="section-subtitle">Manage delivery parcels</p>
        </div>

        {parcels.length === 0 ? (
          <p>No parcels found.</p>
        ) : (
          <table className="users-table">
            <thead>
              <tr>
                <th>Tracking ID</th>
                <th>Recipient</th>
                <th>Status</th>
                <th><center>Actions</center></th>
              </tr>
            </thead>
            <tbody>
              {parcels.map((parcel) => (
                <tr key={parcel.id}>
                  <td>{parcel.trackingId}</td>
                  <td>{parcel.recipientName} <br /><small>{parcel.recipientEmail}</small></td>
                  <td>{parcel.status}</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="action-btn edit-btn"
                        onClick={() => navigate(`/admin/update-parcel/${parcel.id}`)}
                      >
                        ✏ Update
                      </button>
                      <button 
                        className="action-btn delete-btn"
                        onClick={() => deleteParcel(parcel.id)}
                      >
                        🗑 Remove
                      </button>
                      {parcel.feedback && (
                        <button 
                          className="action-btn view-btn"
                          onClick={() => openFeedback(parcel.feedback)}
                        >
                          👁 View Feedback
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Feedback Modal */}
      {feedbackModal.open && (
        <div style={{
          position: "fixed",
          top: 0, left: 0,
          width: "100%", height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000
        }}
          onClick={closeFeedback}
        >
          <div style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "400px",
            maxWidth: "90%",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            textAlign: "center"
          }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ marginBottom: "10px" }}>📢 User Feedback</h3>
            <p style={{ whiteSpace: "pre-wrap" }}>{feedbackModal.text}</p>
            <button 
              style={{
                marginTop: "15px",
                padding: "8px 16px",
                backgroundColor: "#4f46e5",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
              onClick={closeFeedback}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParcelManager;
