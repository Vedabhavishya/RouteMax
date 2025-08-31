// src/pages/CreateParcel.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Form.css';

const CreateParcel = () => {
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
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setParcel({
      ...parcel,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(
        `http://localhost:8080/api/parcels/admin/add?email=22b01a1266@svecw.edu.in&password=SVECW@2022`,
        parcel
      )
      .then(() => navigate('/admin/dashboard'))
      .catch((err) =>
        alert(
          'Parcel creation failed: ' + (err.response?.data || err.message)
        )
      );
  };

  return (
    <div className="form-container">
      <h2>Create New Parcel</h2>
      <form onSubmit={handleSubmit}>
        {/* Sender Info */}
        <h3>Sender Details</h3>
        <input
          name="senderName"
          placeholder="Sender Name"
          onChange={handleChange}
          required
        />
        <input
          name="senderEmail"
          type="email"
          placeholder="Sender Email"
          onChange={handleChange}
          required
        />
        <input
          name="senderPhone"
          placeholder="Sender Phone"
          onChange={handleChange}
        />
        <input
          name="senderAddress"
          placeholder="Sender Address"
          onChange={handleChange}
        />

        {/* Recipient Info */}
        <h3>Recipient Details</h3>
        <input
          name="recipientName"
          placeholder="Recipient Name"
          onChange={handleChange}
          required
        />
        <input
          name="recipientEmail"
          type="email"
          placeholder="Recipient Email"
          onChange={handleChange}
          required
        />
        <input
          name="recipientPhone"
          placeholder="Recipient Phone"
          onChange={handleChange}
        />
        <input
          name="recipientAddress"
          placeholder="Recipient Address"
          onChange={handleChange}
        />

        {/* Parcel Details */}
        <h3>Parcel Details</h3>
        <textarea
          name="description"
          placeholder="Parcel Description"
          onChange={handleChange}
        />
        <input
          name="itemCost"
          type="number"
          step="0.01"
          placeholder="Item Cost"
          onChange={handleChange}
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

        <button type="submit">Create Parcel</button>
      </form>
    </div>
  );
};

export default CreateParcel;
