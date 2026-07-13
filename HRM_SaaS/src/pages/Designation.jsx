import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
function Designation() {
  const [designations, setDesignations] = useState([
    {
      id: 1,
      name: "Software Engineer",
      department: "Information Technology",
      employees: 8,
      description: "Develops software applications",
    },
    {
      id: 2,
      name: "HR Manager",
      department: "Human Resources",
      employees: 2,
      description: "Manages recruitment process",
    },
  ]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    department: "",
    employees: "",
    description: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const saveDesignation = () => {
    // Required Fields
    if (!formData.id || !formData.name.trim() || !formData.department) {
      alert("Please fill all required fields");
      return;
    }

    // Minimum Length
    if (formData.name.trim().length < 3) {
      alert("Designation name must be at least 3 characters");
      return;
    }

    // Employees Validation
    if (!formData.employees) {
      alert("Please enter total employees");
      return;
    }

    if (Number(formData.employees) < 0) {
      alert("Employees cannot be negative");
      return;
    }

    // Duplicate ID Validation
    if (
      designations.some((item) => item.id == formData.id && item.id !== editId)
    ) {
      alert("Designation ID already exists");
      return;
    }

    // Duplicate Designation Validation
    if (
      designations.some(
        (item) =>
          item.name.toLowerCase() === formData.name.toLowerCase() &&
          item.department === formData.department &&
          item.id !== editId,
      )
    ) {
      alert("Designation already exists in this department");
      return;
    }

    // Update
    if (editId !== null) {
      setDesignations(
        designations.map((item) => (item.id === editId ? formData : item)),
      );
    } else {
      // Add
      setDesignations([...designations, formData]);
    }

    // Reset Form
    setFormData({
      id: "",
      name: "",
      department: "",
      employees: "",
      description: "",
    });

    setEditId(null);
    setShowModal(false);
  };
  // Edit Designation
  const editDesignation = (item) => {
    setFormData(item);
    setEditId(item.id);
    setShowModal(true);
  };

  // Delete Designation
  const deleteDesignation = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this designation?",
    );

    if (confirmDelete) {
      setDesignations(designations.filter((item) => item.id !== id));
    }
  };
  // Search Designation
  const filteredDesignations = designations.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <div className="page-header">
            <div>
              <h1>Designation Management</h1>
              <p>Total Designations : {designations.length}</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                setShowModal(true);
                setEditId(null);

                setFormData({
                  id: "",
                  name: "",
                  department: "",
                  employees: "",
                  description: "",
                });
              }}
            >
              + Add Designation
            </button>
          </div>

          <input
            className="search-box"
            type="text"
            placeholder="🔍 Search Designation..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>
                    {editId !== null ? "Edit Designation" : "Add Designation"}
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
                    placeholder="Designation ID"
                    value={formData.id}
                    onChange={handleChange}
                    disabled={editId !== null}
                  />

                  <input
                    type="text"
                    name="name"
                    placeholder="Designation Name"
                    value={formData.name}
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
                    type="number"
                    name="employees"
                    placeholder="Total Employees"
                    value={formData.employees}
                    onChange={handleChange}
                  />

                  <textarea
                    name="description"
                    placeholder="Designation Description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    style={{
                      gridColumn: "1 / span 2",
                      padding: "12px",
                      border: "1px solid #ddd",
                      borderRadius: "8px",
                      resize: "none",
                      fontSize: "15px",
                    }}
                  />
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={saveDesignation}>
                    {editId !== null
                      ? "Update Designation"
                      : "Save Designation"}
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
                <th>Designation</th>
                <th>Department</th>
                <th>Total Employees</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredDesignations.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>{item.name}</td>

                  <td>{item.department}</td>

                  <td>{item.employees}</td>

                  <td>{item.description}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editDesignation(item)}
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteDesignation(item.id)}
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
              Showing <strong>{filteredDesignations.length}</strong> of{" "}
              <strong>{designations.length}</strong> Designations
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Designation;
