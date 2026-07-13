import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
function Performance() {
  const [performances, setPerformances] = useState([
    {
      id: 1,
      employee: "Kajal Gautam",
      department: "Information Technology",
      designation: "Software Engineer",
      reviewPeriod: "Jan 2026",
      rating: "5",
      status: "Excellent",
    },
    {
      id: 2,
      employee: "Amit Kumar",
      department: "Human Resources",
      designation: "HR Executive",
      reviewPeriod: "Jan 2026",
      rating: "4",
      status: "Good",
    },
  ]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    id: "",
    employee: "",
    department: "",
    designation: "",
    reviewPeriod: "",
    rating: "",
    status: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const savePerformance = () => {
    // Required Fields Validation
    if (
      !formData.id ||
      !formData.employee.trim() ||
      !formData.department ||
      !formData.designation ||
      !formData.reviewPeriod ||
      !formData.rating ||
      !formData.status
    ) {
      alert("Please fill all required fields");
      return;
    }

    // Employee Name Validation
    if (formData.employee.trim().length < 3) {
      alert("Employee name must be at least 3 characters");
      return;
    }

    // Duplicate ID Validation
    if (
      performances.some((item) => item.id == formData.id && item.id !== editId)
    ) {
      alert("Performance ID already exists");
      return;
    }

    // Update
    if (editId !== null) {
      setPerformances(
        performances.map((item) => (item.id === editId ? formData : item)),
      );
    } else {
      // Add
      setPerformances([...performances, formData]);
    }

    // Reset Form
    setFormData({
      id: "",
      employee: "",
      department: "",
      designation: "",
      reviewPeriod: "",
      rating: "",
      status: "",
    });

    setEditId(null);
    setShowModal(false);
  };
  // Edit Performance
  const editPerformance = (item) => {
    setFormData(item);
    setEditId(item.id);
    setShowModal(true);
  };

  // Delete Performance
  const deletePerformance = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this performance record?",
    );

    if (confirmDelete) {
      setPerformances(performances.filter((item) => item.id !== id));
    }
  };

  // Search Performance
  const filteredPerformances = performances.filter((item) =>
    item.employee.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <div className="page-header">
            <div>
              <h1>Performance Management</h1>
              <p>Total Performance Records : {performances.length}</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                setShowModal(true);
                setEditId(null);

                setFormData({
                  id: "",
                  employee: "",
                  department: "",
                  designation: "",
                  reviewPeriod: "",
                  rating: "",
                  status: "",
                });
              }}
            >
              + Add Performance
            </button>
          </div>

          <input
            className="search-box"
            type="text"
            placeholder="🔍 Search Employee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>
                    {editId !== null ? "Edit Performance" : "Add Performance"}
                  </h2>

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
                    placeholder="Performance ID"
                    value={formData.id}
                    onChange={handleChange}
                    disabled={editId !== null}
                  />

                  <input
                    type="text"
                    name="employee"
                    placeholder="Employee Name"
                    value={formData.employee}
                    onChange={handleChange}
                  />

                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                  >
                    <option value="">Select Department</option>
                    <option value="Information Technology">
                      Information Technology
                    </option>
                    <option value="Human Resources">Human Resources</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                  </select>

                  <select
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                  >
                    <option value="">Select Designation</option>
                    <option value="Software Engineer">Software Engineer</option>
                    <option value="HR Executive">HR Executive</option>
                    <option value="Accountant">Accountant</option>
                    <option value="Marketing Executive">
                      Marketing Executive
                    </option>
                    <option value="Sales Executive">Sales Executive</option>
                  </select>

                  <input
                    type="text"
                    name="reviewPeriod"
                    placeholder="Review Period (e.g. Jan 2026)"
                    value={formData.reviewPeriod}
                    onChange={handleChange}
                  />

                  <select
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                  >
                    <option value="">Select Rating</option>
                    <option value="5">⭐⭐⭐⭐⭐ (5)</option>
                    <option value="4">⭐⭐⭐⭐ (4)</option>
                    <option value="3">⭐⭐⭐ (3)</option>
                    <option value="2">⭐⭐ (2)</option>
                    <option value="1">⭐ (1)</option>
                  </select>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="">Select Status</option>
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Average">Average</option>
                    <option value="Needs Improvement">Needs Improvement</option>
                  </select>
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={savePerformance}>
                    {editId !== null
                      ? "Update Performance"
                      : "Save Performance"}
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
                <th>Employee</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Review Period</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPerformances.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>{item.employee}</td>

                  <td>{item.department}</td>

                  <td>{item.designation}</td>

                  <td>{item.reviewPeriod}</td>

                  <td>{item.rating} ⭐</td>

                  <td>{item.status}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editPerformance(item)}
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deletePerformance(item.id)}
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
              Showing <strong>{filteredPerformances.length}</strong> of{" "}
              <strong>{performances.length}</strong> Performance Records
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Performance;
