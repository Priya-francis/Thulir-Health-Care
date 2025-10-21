import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";

export default function Signup() {
  const [formData, setFormData] = useState({ name: "", mail: "", phoneno: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
  const response = await axios.post("https://thulir-backend-1.onrender.com/user/signup", formData);

  alert(response.data.message || "Account created successfully!");
  navigate("/login");
} catch (error) {
  console.error("Signup error:", error.response?.data || error.message);
  alert(error.response?.data?.message || "Signup failed!");
}
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h6 className="title">SIGNUP</h6>
        <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
        <input type="email" name="mail" placeholder="Email" onChange={handleChange} required />
        <input type="text" name="phoneno" placeholder="Phone Number" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Create Account</button>
        <p className="switch-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

