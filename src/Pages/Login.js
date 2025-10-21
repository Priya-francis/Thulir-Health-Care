import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "./Auth.css";

export default function Login() {
  const [formData, setFormData] = useState({ mail: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

 try {
  const response = await axios.post("https://thulir-backend-1.onrender.com/user/login", formData);

  if (response.data.message === "Login successful") {
    Swal.fire({
      title: "Login Successful!",
      text: `Welcome back, ${response.data.user.name || "User"}!`,
      icon: "success",
      confirmButtonText: "OK",
    }).then(() => {
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/");
    });
  } else {
    Swal.fire({
      title: "⚠️ Invalid Login",
      text: "Invalid email or password!",
      icon: "warning",
      confirmButtonText: "Try Again",
    });
  }
} catch (error) {
  console.error("Login error:", error.response?.data || error.message);
  Swal.fire({
    title: "❌ Error",
    text: error.response?.data?.message || "Invalid email or password!",
    icon: "error",
    confirmButtonText: "OK",
  });
}
};


  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h6 className="title">LOGIN</h6>
        <input type="email" name="mail" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Login</button>
        <p className="switch-text">
          Don’t have an account? <Link to="/signup">Signup</Link>
        </p>
      </form>
    </div>
  );
}

