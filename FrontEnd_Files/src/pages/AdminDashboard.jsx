// src/pages/AdminDashboard.jsx
import React, { useState } from 'react';
import UserManager from './UserManager';
import ParcelManager from './ParcelManager';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [selectedTab, setSelectedTab] = useState(null);

  const goBack = () => setSelectedTab(null);

  if (selectedTab === 'users') return <UserManager onBack={goBack} />;
  if (selectedTab === 'parcels') return <ParcelManager onBack={goBack} />;

  return (
    <div className="admin-dashboard">
      <h1 className="dashboard-title">Welcome, Admin</h1><br></br><br></br>
      <div className="portal-container">
        <div className="portal-card" onClick={() => setSelectedTab('users')}>
          <h2>User Portal</h2>
          <p>Manage registered users</p>
          <div className="icon">👤</div>
        </div>
        <div className="portal-card" onClick={() => setSelectedTab('parcels')}>
          <h2>Parcel Portal</h2>
          <p>Manage parcel tracking & logistics</p>
          <div className="icon">📦</div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
