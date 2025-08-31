import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../api/userService';
import './Form.css';

function UserLogin() {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const nav = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(credentials);

      // ✅ Save credentials to localStorage
      localStorage.setItem('userEmail', credentials.email);
      localStorage.setItem('userPassword', credentials.password);

      alert("Login successful");

      // ✅ Navigate to User Dashboard
      nav('/user/dashboard');
    } catch (err) {
      alert("Login failed: Invalid credentials");
    }
  };

  return (
    <div className="form-container">
      <h2>User Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={credentials.email}
          onChange={(e) =>
            setCredentials({ ...credentials, email: e.target.value })
          }
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={credentials.password}
          onChange={(e) =>
            setCredentials({ ...credentials, password: e.target.value })
          }
          required
        />
        <button type="submit">Login</button>
      </form>

      {/* 🔗 Link to Signup */}
      <p className="link-text">
        Don't have an account?{' '}
        <span className="link" onClick={() => nav('/signup')}>
          Sign up
        </span>
      </p>
    </div>
  );
}

export default UserLogin;
