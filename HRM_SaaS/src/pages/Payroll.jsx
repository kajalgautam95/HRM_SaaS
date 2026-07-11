import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Payroll() {
  const [payrolls, setPayrolls] = useState([
    {
      id: 1,
      employee: "Kajal Gautam",
      department: "IT",
      basicSalary: 35000,
      bonus: 5000,
      deduction: 2000,
    },
    {
      id: 2,
      employee: "Amit Kumar",
      department: "HR",
      basicSalary: 45000,
      bonus: 3000,
      deduction: 1000,
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    id: "",
    employee: "",
    department: "",
    basicSalary: "",
    bonus: "",
    deduction: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const savePayroll = () => {
    if (
      !formData.id ||
      !formData.employee ||
      !formData.department ||
      !formData.basicSalary
    ) {
      alert("Please fill all required fields");
      return;
    }

    if (editId !== null) {
      setPayrolls(
        payrolls.map((item) => (item.id === editId ? formData : item)),
      );
    } else {
      setPayrolls([...payrolls, formData]);
    }

    setFormData({
      id: "",
      employee: "",
      department: "",
      basicSalary: "",
      bonus: "",
      deduction: "",
    });

    setEditId(null);
    setShowModal(false);
  };

  const editPayroll = (item) => {
    setFormData(item);
    setEditId(item.id);
    setShowModal(true);
  };

  const deletePayroll = (id) => {
    setPayrolls(payrolls.filter((item) => item.id !== id));
  };

  const filteredPayrolls = payrolls.filter((item) =>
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
              <h1>Payroll Management</h1>
              <p>Total Payroll Records: {payrolls.length}</p>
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
                  basicSalary: "",
                  bonus: "",
                  deduction: "",
                });
              }}
            >
              + Add Payroll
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
                  <h2>{editId !== null ? "Edit Payroll" : "Add Payroll"}</h2>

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
                    placeholder="Payroll ID"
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

                  <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={formData.department}
                    onChange={handleChange}
                  />

                  <input
                    type="number"
                    name="basicSalary"
                    placeholder="Basic Salary"
                    value={formData.basicSalary}
                    onChange={handleChange}
                  />

                  <input
                    type="number"
                    name="bonus"
                    placeholder="Bonus"
                    value={formData.bonus}
                    onChange={handleChange}
                  />

                  <input
                    type="number"
                    name="deduction"
                    placeholder="Deduction"
                    value={formData.deduction}
                    onChange={handleChange}
                  />
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={savePayroll}>
                    {editId !== null ? "Update Payroll" : "Save Payroll"}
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
                <th>Basic Salary</th>
                <th>Bonus</th>
                <th>Deduction</th>
                <th>Net Salary</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayrolls.map((item) => {
                const netSalary =
                  Number(item.basicSalary) +
                  Number(item.bonus || 0) -
                  Number(item.deduction || 0);

                return (
                  <tr key={item.id}>
                    <td>{item.id}</td>

                    <td>{item.employee}</td>

                    <td>{item.department}</td>

                    <td>₹ {item.basicSalary}</td>

                    <td>₹ {item.bonus}</td>

                    <td>₹ {item.deduction}</td>

                    <td>
                      <strong>₹ {netSalary}</strong>
                    </td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => editPayroll(item)}
                      >
                        ✏ Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deletePayroll(item.id)}
                      >
                        🗑 Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="employee-footer">
            <p>
              Showing <strong>{filteredPayrolls.length}</strong> of{" "}
              <strong>{payrolls.length}</strong> Payroll Records
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payroll;
