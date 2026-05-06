import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5001/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="page-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Sign in to manage your customers and grow your business with a clean CRM dashboard.</p>
        </div>

        <form onSubmit={login} className="form-grid">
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
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </label>

          <button type="submit" className="primary-button">
            Login
          </button>
        </form>

        <div className="auth-footer">
          <span>New here?</span>
          <Link to="/" className="text-link">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}