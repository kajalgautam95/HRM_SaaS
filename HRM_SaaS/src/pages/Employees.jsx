import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Employees() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Kajal Gautam",
      email: "kajal@gmail.com",
      department: "IT",
      designation: "Frontend Developer",
      salary: 35000,
      joiningDate: "2026-01-10",
    },
    {
      id: 2,
      name: "Amit Kumar",
      email: "amit@gmail.com",
      department: "HR",
      designation: "HR Manager",
      salary: 45000,
      joiningDate: "2025-09-15",
    },
  ]);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [newEmployee, setNewEmployee] = useState({
    id: "",
    name: "",
    email: "",
    department: "",
    designation: "",
    salary: "",
    joiningDate: "",
  });

  const handleChange = (e) => {
    setNewEmployee({
      ...newEmployee,
      [e.target.name]: e.target.value,
    });
  };

  const addEmployee = () => {
    if (
      !newEmployee.id ||
      !newEmployee.name ||
      !newEmployee.email ||
      !newEmployee.department ||
      !newEmployee.designation
    ) {
      alert("Please fill all required fields");
      return;
    }

    setEmployees([...employees, newEmployee]);

    setNewEmployee({
      id: "",
      name: "",
      email: "",
      department: "",
      designation: "",
      salary: "",
      joiningDate: "",
    });

    setShowModal(false);
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter((employee) => employee.id !== id));
  };

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <div className="page-header">
            <div>
              <h1>Employee Management</h1>
              <p>Total Employees : {employees.length}</p>
            </div>

            <button className="add-btn" onClick={() => setShowModal(true)}>
              + Add Employee
            </button>
          </div>

          <input
            className="search-box"
            placeholder="🔍 Search Employee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>Add Employee</h2>

                  <button
                    className="close-btn"
                    onClick={() => setShowModal(false)}
                  >
                    ✖
                  </button>
                </div>

                <div className="form-grid">
                  <input
                    type="number"
                    placeholder="Employee ID"
                    name="id"
                    value={newEmployee.id}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    placeholder="Employee Name"
                    name="name"
                    value={newEmployee.name}
                    onChange={handleChange}
                  />

                  <input
                    type="email"
                    placeholder="Email Address"
                    name="email"
                    value={newEmployee.email}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    placeholder="Department"
                    name="department"
                    value={newEmployee.department}
                    onChange={handleChange}
                  />
                  <select
                    name="designation"
                    value={newEmployee.designation}
                    onChange={handleChange}
                  >
                    <option value="">Select Designation</option>
                    <option value="Software Engineer">Software Engineer</option>
                    <option value="HR Manager">HR Manager</option>
                    <option value="Accountant">Accountant</option>
                    <option value="Sales Executive">Sales Executive</option>
                    <option value="Marketing Executive">
                      Marketing Executive
                    </option>
                  </select>

                  <input
                    type="number"
                    placeholder="Salary"
                    name="salary"
                    value={newEmployee.salary}
                    onChange={handleChange}
                  />

                  <input
                    type="date"
                    name="joiningDate"
                    value={newEmployee.joiningDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={addEmployee}>
                    Save Employee
                  </button>

                  <button
                    className="cancel-btn"
                    onClick={() => setShowModal(false)}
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

                <th>Name</th>

                <th>Email</th>

                <th>Department</th>

                <th>Designation</th>

                <th>Salary</th>

                <th>Joining Date</th>
                <th>Assigned Tasks</th>

                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>

                  <td>{employee.name}</td>

                  <td>{employee.email}</td>

                  <td>{employee.department}</td>

                  <td>{employee.designation}</td>

                  <td>₹ {employee.salary}</td>
                  <td>5</td>

                  <td>{employee.joiningDate}</td>

                  <td>
                    <button className="edit-btn">✏ Edit</button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteEmployee(employee.id)}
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
              Showing <strong>{filteredEmployees.length}</strong> of{" "}
              <strong>{employees.length}</strong> Employees
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Employees;
