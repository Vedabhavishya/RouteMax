import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import Signup from './pages/Signup';
import UpdateUser from './pages/UpdateUser';
import CreateUser from './pages/CreateUser';
import UserManager from './pages/UserManager';
import ParcelManager from './pages/ParcelManager';
import CreateParcel from './pages/CreateParcel';
import UpdateParcel from './pages/UpdateParcel';
import './App.css';
import UsersDashboard from './pages/UserDashboard';
import Login from './pages/Login'; // ✅ Your unified login

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} /> {/* ✅ Unified login page */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<UserManager />} />
        <Route path="/admin/parcels" element={<ParcelManager />} />
        <Route path="/admin/create" element={<CreateUser />} />
        <Route path="/admin/update/:id" element={<UpdateUser />} />
        <Route path="/admin/create-parcel" element={<CreateParcel />} />
        <Route path="/admin/update-parcel/:id" element={<UpdateParcel />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/user/dashboard" element={<UsersDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
