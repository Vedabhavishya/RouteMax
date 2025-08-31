import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AdminDashboard.css';

const UserManager = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8080/api/users/all')
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);

  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      axios.delete(`http://localhost:8080/api/users/delete/${id}`)
        .then(() => setUsers(users.filter(user => user.id !== id)))
        .catch((err) => console.error(err));
    }
  };

  const totalUsers = users.length;

  const getInitials = (firstName, lastName) => {
    return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase();
  };

  const getUserRole = (user) => {
    return user.role || 'user';
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Admin Dashboard</h1>
        <button 
          className="create-user-btn" 
          onClick={() => navigate('/admin/create')}
        >
          + Create User
        </button>
      </div>

      {/* Stats */}
      <div className="stats-container">
        <div className="stat-card total-users">
          <div className="stat-header">
            <div className="stat-icon">👥</div>
            <h3 className="stat-title">Total Users</h3>
          </div>
          <p className="stat-value">{totalUsers}</p>
        </div>
      </div>

      {/* Users List */}
      <div className="users-section">
        <div className="section-header">
          <h2 className="section-title">All Users</h2>
          <p className="section-subtitle">Manage user accounts and permissions</p>
        </div>

        {users.length === 0 ? (
          <div className="no-users">
            <p>No users found.</p>
          </div>
        ) : (
          <table className="users-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th><center>Actions</center></th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="user-info">
                      <div className="user-avatar">
                        {getInitials(user.firstName, user.lastName)}
                      </div>
                      <div className="user-details">
                        <h4>{user.firstName} {user.lastName}</h4>
                        <p>{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`role-badge role-${getUserRole(user).toLowerCase()}`}>
                      {getUserRole(user)}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="action-btn edit-btn"
                        onClick={() => navigate(`/admin/update/${user.id}`)}
                      >
                        ✏ Update
                      </button>
                      <button 
                        className="action-btn delete-btn"
                        onClick={() => deleteUser(user.id)}
                      >
                        🗑 Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UserManager;
