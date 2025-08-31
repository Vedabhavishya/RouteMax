// src/pages/UpdateParcel.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Form.css';

const UpdateParcel = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [parcel, setParcel] = useState({
    senderName: '',
    senderEmail: '',
    senderPhone: '',
    senderAddress: '',
    recipientName: '',
    recipientEmail: '',
    recipientPhone: '',
    recipientAddress: '',
    description: '',
    itemCost: '',
    fragile: false,
    status: '',
  });

  // Admin credentials (should ideally be stored securely)
  const adminEmail = "22b01a1266@svecw.edu.in";
  const adminPassword = "SVECW@2022";

  // Fetch existing parcel details
  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/parcels/admin/get/${id}`, {
        params: {
          email: adminEmail,
          password: adminPassword,
        },
      })
      .then((res) => setParcel(res.data))
      .catch((err) => {
        alert("Parcel not found or access denied");
        console.error(err);
      });
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setParcel({
      ...parcel,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  // Submit update
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(
        `http://localhost:8080/api/parcels/admin/update/${id}`,
        parcel,
        {
          params: {
            email: adminEmail,
            password: adminPassword,
          },
        }
      )
      .then(() => navigate('/admin/dashboard'))
      .catch((err) => {
        alert("Update failed");
        console.error(err);
      });
  };

  return (
    <div className="form-container">
      <h2>Update Parcel</h2>
      <form onSubmit={handleSubmit}>
        {/* Sender Info */}
        <h3>Sender Details</h3>
        <input
          name="senderName"
          value={parcel.senderName}
          onChange={handleChange}
          placeholder="Sender Name"
          required
        />
        <input
          name="senderEmail"
          type="email"
          value={parcel.senderEmail}
          onChange={handleChange}
          placeholder="Sender Email"
          required
        />
        <input
          name="senderPhone"
          value={parcel.senderPhone}
          onChange={handleChange}
          placeholder="Sender Phone"
        />
        <input
          name="senderAddress"
          value={parcel.senderAddress}
          onChange={handleChange}
          placeholder="Sender Address"
        />

        {/* Recipient Info */}
        <h3>Recipient Details</h3>
        <input
          name="recipientName"
          value={parcel.recipientName}
          onChange={handleChange}
          placeholder="Recipient Name"
          required
        />
        <input
          name="recipientEmail"
          type="email"
          value={parcel.recipientEmail}
          onChange={handleChange}
          placeholder="Recipient Email"
          required
        />
        <input
          name="recipientPhone"
          value={parcel.recipientPhone}
          onChange={handleChange}
          placeholder="Recipient Phone"
        />
        <input
          name="recipientAddress"
          value={parcel.recipientAddress}
          onChange={handleChange}
          placeholder="Recipient Address"
        />

        {/* Parcel Details */}
        <h3>Parcel Details</h3>
        <textarea
          name="description"
          value={parcel.description}
          onChange={handleChange}
          placeholder="Parcel Description"
        />
        <input
          name="itemCost"
          type="number"
          step="0.01"
          value={parcel.itemCost}
          onChange={handleChange}
          placeholder="Item Cost"
        />
        <label>
          <input
            type="checkbox"
            name="fragile"
            checked={parcel.fragile}
            onChange={handleChange}
          />{' '}
          Fragile Item
        </label>

        {/* Status Dropdown */}
        <h3>Status</h3>
        <select
          name="status"
          value={parcel.status}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Status --</option>
          <option value="Dispatching Soon">Dispatching Soon</option>
          <option value="Dispatched">Dispatched</option>
          <option value="In Transit">In Transit</option>
          <option value="Out for Delivery">Out for Delivery</option>
          <option value="Delivered">Delivered</option>
        </select>

        <button type="submit">Update Parcel</button>
      </form>
    </div>
  );
};

export default UpdateParcel;
