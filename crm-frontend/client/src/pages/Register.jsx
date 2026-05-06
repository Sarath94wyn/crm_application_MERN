import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5001/api/auth/register", form);
      alert("Registered successfully");
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <div className="page-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Create your account</h2>
          <p>Start using the CRM dashboard to store customer details and track conversations easily.</p>
        </div>

        <form onSubmit={handleSubmit} className="form-grid">
          <label className="form-group">
            Full Name
            <input
              className="input-field"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>

          <label className="form-group">
            Email
            <input
              className="input-field"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>

          <label className="form-group">
            Password
            <input
              className="input-field"
              type="password"
              placeholder="Create a password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </label>

          <button type="submit" className="primary-button">
            Register
          </button>
        </form>

        <div className="auth-footer">
          <span>Already have an account?</span>
          <Link to="/login" className="text-link">
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
}