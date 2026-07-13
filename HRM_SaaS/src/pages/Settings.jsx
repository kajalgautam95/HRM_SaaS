import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
function Settings() {
  const [settings, setSettings] = useState([
    {
      id: 1,
      companyName: "HRM SaaS Pvt. Ltd.",
      companyEmail: "info@hrmsaas.com",
      phone: "+91 9876543210",
      timezone: "Asia/Kolkata",
      currency: "INR",
      status: "Active",
    },
  ]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    id: "",
    companyName: "",
    companyEmail: "",
    phone: "",
    timezone: "",
    currency: "",
    status: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const saveSettings = () => {
    // Required Fields Validation
    if (
      !formData.id ||
      !formData.companyName.trim() ||
      !formData.companyEmail.trim() ||
      !formData.phone.trim() ||
      !formData.timezone ||
      !formData.currency ||
      !formData.status
    ) {
      alert("Please fill all required fields");
      return;
    }

    // Company Name Validation
    if (formData.companyName.trim().length < 3) {
      alert("Company name must be at least 3 characters");
      return;
    }

    // Duplicate ID Validation
    if (settings.some((item) => item.id == formData.id && item.id !== editId)) {
      alert("Settings ID already exists");
      return;
    }

    // Update Settings
    if (editId !== null) {
      setSettings(
        settings.map((item) => (item.id === editId ? formData : item)),
      );
    } else {
      // Add Settings
      setSettings([...settings, formData]);
    }

    // Reset Form
    setFormData({
      id: "",
      companyName: "",
      companyEmail: "",
      phone: "",
      timezone: "",
      currency: "",
      status: "",
    });

    setEditId(null);
    setShowModal(false);
  };
  // Edit Settings
  const editSettings = (item) => {
    setFormData(item);
    setEditId(item.id);
    setShowModal(true);
  };

  // Delete Settings
  const deleteSettings = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete these settings?",
    );

    if (confirmDelete) {
      setSettings(settings.filter((item) => item.id !== id));
    }
  };

  // Search Settings
  const filteredSettings = settings.filter((item) =>
    item.companyName.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <div className="page-header">
            <div>
              <h1>Settings Management</h1>
              <p>Total Settings : {settings.length}</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                setShowModal(true);
                setEditId(null);

                setFormData({
                  id: "",
                  companyName: "",
                  companyEmail: "",
                  phone: "",
                  timezone: "",
                  currency: "",
                  status: "",
                });
              }}
            >
              + Add Settings
            </button>
          </div>

          <input
            className="search-box"
            type="text"
            placeholder="🔍 Search Company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>{editId !== null ? "Edit Settings" : "Add Settings"}</h2>

                  <button
                    className="close-btn"
                    onClick={() => {
                      setShowModal(false);
                      setEditId(null);
                    }}
                  >
                    ✖
                  </button>
                </div>

                <div className="form-grid">
                  <input
                    type="number"
                    name="id"
                    placeholder="Settings ID"
                    value={formData.id}
                    onChange={handleChange}
                    disabled={editId !== null}
                  />

                  <input
                    type="text"
                    name="companyName"
                    placeholder="Company Name"
                    value={formData.companyName}
                    onChange={handleChange}
                  />

                  <input
                    type="email"
                    name="companyEmail"
                    placeholder="Company Email"
                    value={formData.companyEmail}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                  />

                  <select
                    name="timezone"
                    value={formData.timezone}
                    onChange={handleChange}
                  >
                    <option value="">Select Timezone</option>
                    <option value="Asia/Kolkata">Asia/Kolkata</option>
                    <option value="UTC">UTC</option>
                    <option value="America/New_York">America/New_York</option>
                    <option value="Europe/London">Europe/London</option>
                  </select>

                  <select
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                  >
                    <option value="">Select Currency</option>
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                  </select>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="">Select Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={saveSettings}>
                    {editId !== null ? "Update Settings" : "Save Settings"}
                  </button>

                  <button
                    className="cancel-btn"
                    onClick={() => {
                      setShowModal(false);
                      setEditId(null);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
          <table className="employee-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Company Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Timezone</th>
                <th>Currency</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredSettings.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>{item.companyName}</td>

                  <td>{item.companyEmail}</td>

                  <td>{item.phone}</td>

                  <td>{item.timezone}</td>

                  <td>{item.currency}</td>

                  <td>{item.status}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editSettings(item)}
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteSettings(item.id)}
                    >
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="employee-footer">
            <p>
              Showing <strong>{filteredSettings.length}</strong> of{" "}
              <strong>{settings.length}</strong> Settings
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
