import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
function Projects() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      projectName: "HRM SaaS",
      department: "Information Technology",
      manager: "Kajal Gautam",
      teamMembers: 6,
      startDate: "2026-07-01",
      endDate: "2026-10-30",
      status: "In Progress",
      progress: 65,
    },
    {
      id: 2,
      projectName: "Employee Portal",
      department: "Human Resources",
      manager: "Amit Kumar",
      teamMembers: 4,
      startDate: "2026-06-15",
      endDate: "2026-09-15",
      status: "Completed",
      progress: 100,
    },
  ]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    id: "",
    projectName: "",
    department: "",
    manager: "",
    teamMembers: "",
    startDate: "",
    endDate: "",
    status: "",
    progress: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const saveProject = () => {
    // Required Fields Validation
    if (
      !formData.id ||
      !formData.projectName.trim() ||
      !formData.department ||
      !formData.manager.trim() ||
      !formData.teamMembers ||
      !formData.startDate ||
      !formData.endDate ||
      !formData.status ||
      !formData.progress
    ) {
      alert("Please fill all required fields");
      return;
    }

    // Project Name Validation
    if (formData.projectName.trim().length < 3) {
      alert("Project name must be at least 3 characters");
      return;
    }

    // Team Members Validation
    if (Number(formData.teamMembers) <= 0) {
      alert("Team members must be greater than 0");
      return;
    }

    // Progress Validation
    if (Number(formData.progress) < 0 || Number(formData.progress) > 100) {
      alert("Progress must be between 0 and 100");
      return;
    }

    // Date Validation
    if (formData.startDate > formData.endDate) {
      alert("End Date must be after Start Date");
      return;
    }

    // Duplicate ID Validation
    if (projects.some((item) => item.id == formData.id && item.id !== editId)) {
      alert("Project ID already exists");
      return;
    }

    // Update
    if (editId !== null) {
      setProjects(
        projects.map((item) => (item.id === editId ? formData : item)),
      );
    } else {
      // Add
      setProjects([...projects, formData]);
    }

    // Reset Form
    setFormData({
      id: "",
      projectName: "",
      department: "",
      manager: "",
      teamMembers: "",
      startDate: "",
      endDate: "",
      status: "",
      progress: "",
    });

    setEditId(null);
    setShowModal(false);
  };
  // Edit Project
  const editProject = (item) => {
    setFormData(item);
    setEditId(item.id);
    setShowModal(true);
  };

  // Delete Project
  const deleteProject = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?",
    );

    if (confirmDelete) {
      setProjects(projects.filter((item) => item.id !== id));
    }
  };

  // Search Project
  const filteredProjects = projects.filter((item) =>
    item.projectName.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <div className="page-header">
            <div>
              <h1>Projects Management</h1>
              <p>Total Projects : {projects.length}</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                setShowModal(true);
                setEditId(null);

                setFormData({
                  id: "",
                  projectName: "",
                  department: "",
                  manager: "",
                  teamMembers: "",
                  startDate: "",
                  endDate: "",
                  status: "",
                  progress: "",
                });
              }}
            >
              + Add Project
            </button>
          </div>

          <input
            className="search-box"
            type="text"
            placeholder="🔍 Search Project..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>{editId !== null ? "Edit Project" : "Add Project"}</h2>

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
                    placeholder="Project ID"
                    value={formData.id}
                    onChange={handleChange}
                    disabled={editId !== null}
                  />

                  <input
                    type="text"
                    name="projectName"
                    placeholder="Project Name"
                    value={formData.projectName}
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

                  <input
                    type="text"
                    name="manager"
                    placeholder="Project Manager"
                    value={formData.manager}
                    onChange={handleChange}
                  />

                  <input
                    type="number"
                    name="teamMembers"
                    placeholder="Team Members"
                    value={formData.teamMembers}
                    onChange={handleChange}
                  />

                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                  />

                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                  />

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="">Select Status</option>
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="On Hold">On Hold</option>
                  </select>

                  <input
                    type="number"
                    name="progress"
                    placeholder="Progress (%)"
                    value={formData.progress}
                    onChange={handleChange}
                    min="0"
                    max="100"
                  />
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={saveProject}>
                    {editId !== null ? "Update Project" : "Save Project"}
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
                <th>Project Name</th>
                <th>Department</th>
                <th>Manager</th>
                <th>Team Members</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th>Progress</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredProjects.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>{item.projectName}</td>

                  <td>{item.department}</td>

                  <td>{item.manager}</td>

                  <td>{item.teamMembers}</td>

                  <td>{item.startDate}</td>

                  <td>{item.endDate}</td>

                  <td>{item.status}</td>

                  <td>{item.progress}%</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editProject(item)}
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteProject(item.id)}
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
              Showing <strong>{filteredProjects.length}</strong> of{" "}
              <strong>{projects.length}</strong> Projects
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
