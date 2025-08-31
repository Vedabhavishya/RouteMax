import React, { useState } from 'react';
import { registerUser } from '../api/userService';
import './Form.css';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await registerUser(formData);
      alert(res.data); // Success message from backend
      nav('/login');   // Navigate to login page after successful registration
    } catch (err) {
      if (err.response) {
        alert(err.response.data); // Show backend error (e.g. "Email already exists!")
      } else {
        alert("Registration failed.");
      }
    }
  };

  return (
    <div className="form-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="First Name" required onChange={e => setFormData({ ...formData, firstName: e.target.value })} />
        <input type="text" placeholder="Last Name" required onChange={e => setFormData({ ...formData, lastName: e.target.value })} />
        <input type="email" placeholder="Email" required onChange={e => setFormData({ ...formData, email: e.target.value })} />
        <input type="password" placeholder="Password" required onChange={e => setFormData({ ...formData, password: e.target.value })} />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Signup;
