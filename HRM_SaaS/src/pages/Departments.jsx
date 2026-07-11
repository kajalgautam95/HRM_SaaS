import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Departments() {
  const [departments, setDepartments] = useState([
    {
      id: 1,
      name: "Information Technology",
      head: "Kajal Gautam",
      employees: 12,
      description: "Software Development Team",
    },
    {
      id: 2,
      name: "Human Resources",
      head: "Amit Kumar",
      employees: 5,
      description: "Hiring & Employee Management",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    head: "",
    employees: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const saveDepartment = () => {
    if (!formData.id || !formData.name || !formData.head) {
      alert("Please fill all required fields");
      return;
    }

    if (editId !== null) {
      setDepartments(
        departments.map((item) => (item.id === editId ? formData : item)),
      );
    } else {
      setDepartments([...departments, formData]);
    }

    setFormData({
      id: "",
      name: "",
      head: "",
      employees: "",
      description: "",
    });

    setEditId(null);
    setShowModal(false);
  };

  const editDepartment = (item) => {
    setFormData(item);
    setEditId(item.id);
    setShowModal(true);
  };

  const deleteDepartment = (id) => {
    setDepartments(departments.filter((item) => item.id !== id));
  };

  const filteredDepartments = departments.filter((item) =>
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
              <h1>Department Management</h1>
              <p>Total Departments : {departments.length}</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                setShowModal(true);
                setEditId(null);

                setFormData({
                  id: "",
                  name: "",
                  head: "",
                  employees: "",
                  description: "",
                });
              }}
            >
              + Add Department
            </button>
          </div>

          <input
            className="search-box"
            placeholder="🔍 Search Department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>
                    {editId !== null ? "Edit Department" : "Add Department"}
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
                    placeholder="Department ID"
                    value={formData.id}
                    onChange={handleChange}
                    disabled={editId !== null}
                  />

                  <input
                    type="text"
                    name="name"
                    placeholder="Department Name"
                    value={formData.name}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="head"
                    placeholder="Department Head"
                    value={formData.head}
                    onChange={handleChange}
                  />

                  <input
                    type="number"
                    name="employees"
                    placeholder="Total Employees"
                    value={formData.employees}
                    onChange={handleChange}
                  />

                  <textarea
                    name="description"
                    placeholder="Department Description"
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
                  <button className="save-btn" onClick={saveDepartment}>
                    {editId !== null ? "Update Department" : "Save Department"}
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
                <th>Department</th>
                <th>Department Head</th>
                <th>Total Employees</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredDepartments.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>{item.name}</td>

                  <td>{item.head}</td>

                  <td>{item.employees}</td>

                  <td>{item.description}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editDepartment(item)}
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteDepartment(item.id)}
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
              Showing <strong>{filteredDepartments.length}</strong> of{" "}
              <strong>{departments.length}</strong> Departments
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Departments;
