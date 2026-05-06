import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "" });
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/customers", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCustomers(res.data);
    } catch (error) {
      console.error(error);
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchData();
  }, [token]);

  const addCustomer = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5001/api/customers", form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setForm({ name: "", email: "", phone: "", company: "" });
      fetchData();
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.msg || "Could not add customer");
    }
  };

  const deleteCustomer = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/customers/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData();
    } catch (error) {
      console.error(error);
      alert("Delete failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-topbar">
        <div>
          <p className="eyebrow">CRM Dashboard</p>
          <h1>Customer Management</h1>
          <p className="subtext">Add, view and delete customers from a simple and modern workspace.</p>
        </div>

        <button className="secondary-button" onClick={logout}>
          Logout
        </button>
      </header>

      <section className="dashboard-grid">
        <div className="panel card-panel">
          <h2>Add New Customer</h2>
          <form onSubmit={addCustomer} className="customer-form">
            <label className="form-group">
              Name
              <input
                className="input-field"
                placeholder="Customer name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label className="form-group">
              Email
              <input
                className="input-field"
                placeholder="Customer email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
            <label className="form-group">
              Phone
              <input
                className="input-field"
                placeholder="Phone number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </label>
            <label className="form-group">
              Company
              <input
                className="input-field"
                placeholder="Company name"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
              />
            </label>
            <button type="submit" className="primary-button">
              Add Customer
            </button>
          </form>
        </div>

        <div className="panel list-panel">
          <div className="panel-header">
            <h2>Your Customers</h2>
            <span>{customers.length} total</span>
          </div>

          <div className="customer-list">
            {customers.length === 0 ? (
              <p className="empty-state">No customers yet. Add one to get started.</p>
            ) : (
              customers.map((customer) => (
                <div key={customer._id} className="customer-card">
                  <div>
                    <h3>{customer.name}</h3>
                    <p>{customer.company}</p>
                    <p>{customer.email}</p>
                    <p>{customer.phone}</p>
                  </div>
                  <button
                    type="button"
                    className="danger-button"
                    onClick={() => deleteCustomer(customer._id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}