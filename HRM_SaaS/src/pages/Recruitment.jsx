import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
function Recruitment() {
  const [recruitments, setRecruitments] = useState([
    {
      id: 1,
      jobTitle: "Software Engineer",
      department: "Information Technology",
      designation: "Software Engineer",
      vacancies: 5,
      jobType: "Full Time",
      status: "Open",
    },
    {
      id: 2,
      jobTitle: "HR Executive",
      department: "Human Resources",
      designation: "HR Executive",
      vacancies: 2,
      jobType: "Full Time",
      status: "Closed",
    },
  ]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    id: "",
    jobTitle: "",
    department: "",
    designation: "",
    vacancies: "",
    jobType: "",
    status: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const saveRecruitment = () => {
    // Required Fields Validation
    if (
      !formData.id ||
      !formData.jobTitle.trim() ||
      !formData.department ||
      !formData.designation ||
      !formData.vacancies ||
      !formData.jobType ||
      !formData.status
    ) {
      alert("Please fill all required fields");
      return;
    }

    // Job Title Length
    if (formData.jobTitle.trim().length < 3) {
      alert("Job Title must be at least 3 characters");
      return;
    }

    // Vacancies Validation
    if (Number(formData.vacancies) <= 0) {
      alert("Vacancies must be greater than 0");
      return;
    }

    // Duplicate ID Validation
    if (
      recruitments.some((item) => item.id == formData.id && item.id !== editId)
    ) {
      alert("Recruitment ID already exists");
      return;
    }

    // Update Recruitment
    if (editId !== null) {
      setRecruitments(
        recruitments.map((item) => (item.id === editId ? formData : item)),
      );
    } else {
      // Add Recruitment
      setRecruitments([...recruitments, formData]);
    }

    // Reset Form
    setFormData({
      id: "",
      jobTitle: "",
      department: "",
      designation: "",
      vacancies: "",
      jobType: "",
      status: "",
    });

    setEditId(null);
    setShowModal(false);
  };
  // Edit Recruitment
  const editRecruitment = (item) => {
    setFormData(item);
    setEditId(item.id);
    setShowModal(true);
  };

  // Delete Recruitment
  const deleteRecruitment = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this recruitment?",
    );

    if (confirmDelete) {
      setRecruitments(recruitments.filter((item) => item.id !== id));
    }
  };

  // Search Recruitment
  const filteredRecruitments = recruitments.filter((item) =>
    item.jobTitle.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <div className="page-header">
            <div>
              <h1>Recruitment Management</h1>
              <p>Total Recruitments : {recruitments.length}</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                setShowModal(true);
                setEditId(null);

                setFormData({
                  id: "",
                  jobTitle: "",
                  department: "",
                  designation: "",
                  vacancies: "",
                  jobType: "",
                  status: "",
                });
              }}
            >
              + Add Recruitment
            </button>
          </div>

          <input
            className="search-box"
            type="text"
            placeholder="🔍 Search Recruitment..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>
                    {editId !== null ? "Edit Recruitment" : "Add Recruitment"}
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
                    placeholder="Recruitment ID"
                    value={formData.id}
                    onChange={handleChange}
                    disabled={editId !== null}
                  />

                  <input
                    type="text"
                    name="jobTitle"
                    placeholder="Job Title"
                    value={formData.jobTitle}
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
                    type="number"
                    name="vacancies"
                    placeholder="Vacancies"
                    value={formData.vacancies}
                    onChange={handleChange}
                  />

                  <select
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleChange}
                  >
                    <option value="">Select Job Type</option>
                    <option value="Full Time">Full Time</option>
                    <option value="Part Time">Part Time</option>
                    <option value="Internship">Internship</option>
                    <option value="Contract">Contract</option>
                  </select>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="">Select Status</option>
                    <option value="Open">Open</option>
                    <option value="Closed">Closed</option>
                    <option value="On Hold">On Hold</option>
                  </select>
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={saveRecruitment}>
                    {editId !== null
                      ? "Update Recruitment"
                      : "Save Recruitment"}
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
                <th>Job Title</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Vacancies</th>
                <th>Job Type</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecruitments.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>{item.jobTitle}</td>

                  <td>{item.department}</td>

                  <td>{item.designation}</td>

                  <td>{item.vacancies}</td>

                  <td>{item.jobType}</td>

                  <td>{item.status}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editRecruitment(item)}
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteRecruitment(item.id)}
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
              Showing <strong>{filteredRecruitments.length}</strong> of{" "}
              <strong>{recruitments.length}</strong> Recruitments
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Recruitment;
