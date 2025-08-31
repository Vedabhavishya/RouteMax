import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Form.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:8080/api/users/login", {
        email,
        password
      });

      let role = response.data.role || (response.data.email ? "USER" : null);

      if (role === "ADMIN") {
        localStorage.setItem("adminEmail", email);
        localStorage.setItem("adminPassword", password);
        navigate("/admin/dashboard");
      } else if (role === "USER") {
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPassword", password);
        navigate("/user/dashboard");
      } else {
        alert("Unknown role");
      }
    } catch (error) {
      alert("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="link-text">
        Don’t have an account?{" "}
        <Link to="/signup" className="link">
          Register
        </Link>
      </p>
    </div>
  );
};

export default Login;
