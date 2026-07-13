import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
function Reports() {
  const [reports, setReports] = useState([
    {
      id: 1,
      reportName: "Employee Report",
      category: "Employee",
      generatedDate: "2026-07-13",
      status: "Generated",
    },
    {
      id: 2,
      reportName: "Attendance Report",
      category: "Attendance",
      generatedDate: "2026-07-12",
      status: "Pending",
    },
  ]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    id: "",
    reportName: "",
    category: "",
    generatedDate: "",
    status: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const saveReport = () => {
    // Required Fields Validation
    if (
      !formData.id ||
      !formData.reportName.trim() ||
      !formData.category ||
      !formData.generatedDate ||
      !formData.status
    ) {
      alert("Please fill all required fields");
      return;
    }

    // Report Name Validation
    if (formData.reportName.trim().length < 3) {
      alert("Report name must be at least 3 characters");
      return;
    }

    // Duplicate ID Validation
    if (reports.some((item) => item.id == formData.id && item.id !== editId)) {
      alert("Report ID already exists");
      return;
    }

    // Update Report
    if (editId !== null) {
      setReports(reports.map((item) => (item.id === editId ? formData : item)));
    } else {
      // Add Report
      setReports([...reports, formData]);
    }

    // Reset Form
    setFormData({
      id: "",
      reportName: "",
      category: "",
      generatedDate: "",
      status: "",
    });

    setEditId(null);
    setShowModal(false);
  };
  // Edit Report
  const editReport = (item) => {
    setFormData(item);
    setEditId(item.id);
    setShowModal(true);
  };

  // Delete Report
  const deleteReport = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this report?",
    );

    if (confirmDelete) {
      setReports(reports.filter((item) => item.id !== id));
    }
  };

  // Search Report
  const filteredReports = reports.filter((item) =>
    item.reportName.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <div className="page-header">
            <div>
              <h1>Reports Management</h1>
              <p>Total Reports : {reports.length}</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                setShowModal(true);
                setEditId(null);

                setFormData({
                  id: "",
                  reportName: "",
                  category: "",
                  generatedDate: "",
                  status: "",
                });
              }}
            >
              + Add Report
            </button>
          </div>

          <input
            className="search-box"
            type="text"
            placeholder="🔍 Search Report..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>{editId !== null ? "Edit Report" : "Add Report"}</h2>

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
                    placeholder="Report ID"
                    value={formData.id}
                    onChange={handleChange}
                    disabled={editId !== null}
                  />

                  <input
                    type="text"
                    name="reportName"
                    placeholder="Report Name"
                    value={formData.reportName}
                    onChange={handleChange}
                  />

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="">Select Category</option>
                    <option value="Employee">Employee</option>
                    <option value="Attendance">Attendance</option>
                    <option value="Leave">Leave</option>
                    <option value="Payroll">Payroll</option>
                    <option value="Department">Department</option>
                  </select>

                  <input
                    type="date"
                    name="generatedDate"
                    value={formData.generatedDate}
                    onChange={handleChange}
                  />

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="">Select Status</option>
                    <option value="Generated">Generated</option>
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                  </select>
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={saveReport}>
                    {editId !== null ? "Update Report" : "Save Report"}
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
                <th>Report Name</th>
                <th>Category</th>
                <th>Generated Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredReports.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>{item.reportName}</td>

                  <td>{item.category}</td>

                  <td>{item.generatedDate}</td>

                  <td>{item.status}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editReport(item)}
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteReport(item.id)}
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
              Showing <strong>{filteredReports.length}</strong> of{" "}
              <strong>{reports.length}</strong> Reports
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
