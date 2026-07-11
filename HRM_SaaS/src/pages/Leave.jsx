import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Leave() {
  const [leaves, setLeaves] = useState([
    {
      id: 1,
      employee: "Kajal Gautam",
      type: "Casual Leave",
      from: "2026-07-12",
      to: "2026-07-14",
      reason: "Family Function",
      status: "Pending",
    },
    {
      id: 2,
      employee: "Amit Kumar",
      type: "Sick Leave",
      from: "2026-07-20",
      to: "2026-07-22",
      reason: "Fever",
      status: "Approved",
    },
  ]);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [newLeave, setNewLeave] = useState({
    id: "",
    employee: "",
    type: "",
    from: "",
    to: "",
    reason: "",
    status: "Pending",
  });

  const handleChange = (e) => {
    setNewLeave({
      ...newLeave,
      [e.target.name]: e.target.value,
    });
  };

  const addLeave = () => {
    if (
      !newLeave.id ||
      !newLeave.employee ||
      !newLeave.type ||
      !newLeave.from ||
      !newLeave.to
    ) {
      alert("Please fill all required fields");
      return;
    }

    setLeaves([...leaves, newLeave]);

    setNewLeave({
      id: "",
      employee: "",
      type: "",
      from: "",
      to: "",
      reason: "",
      status: "Pending",
    });

    setShowModal(false);
  };

  const deleteLeave = (id) => {
    setLeaves(leaves.filter((leave) => leave.id !== id));
  };

  const updateStatus = (id, status) => {
    setLeaves(
      leaves.map((leave) => (leave.id === id ? { ...leave, status } : leave)),
    );
  };

  const filteredLeaves = leaves.filter((leave) =>
    leave.employee.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <div className="page-header">
            <div>
              <h1>Leave Management</h1>
              <p>Total Leave Records: {leaves.length}</p>
            </div>

            <button className="add-btn" onClick={() => setShowModal(true)}>
              + Apply Leave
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
                  <h2>Apply Leave</h2>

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
                    name="id"
                    placeholder="Leave ID"
                    value={newLeave.id}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="employee"
                    placeholder="Employee Name"
                    value={newLeave.employee}
                    onChange={handleChange}
                  />

                  <select
                    name="type"
                    value={newLeave.type}
                    onChange={handleChange}
                  >
                    <option value="">Select Leave Type</option>
                    <option value="Casual Leave">Casual Leave</option>
                    <option value="Sick Leave">Sick Leave</option>
                    <option value="Earned Leave">Earned Leave</option>
                    <option value="Maternity Leave">Maternity Leave</option>
                  </select>

                  <input
                    type="date"
                    name="from"
                    value={newLeave.from}
                    onChange={handleChange}
                  />

                  <input
                    type="date"
                    name="to"
                    value={newLeave.to}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="reason"
                    placeholder="Reason"
                    value={newLeave.reason}
                    onChange={handleChange}
                  />
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={addLeave}>
                    Apply Leave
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
                <th>Employee</th>
                <th>Leave Type</th>
                <th>From</th>
                <th>To</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredLeaves.map((leave) => (
                <tr key={leave.id}>
                  <td>{leave.id}</td>
                  <td>{leave.employee}</td>
                  <td>{leave.type}</td>
                  <td>{leave.from}</td>
                  <td>{leave.to}</td>
                  <td>{leave.reason}</td>

                  <td>
                    <span
                      className={
                        leave.status === "Approved"
                          ? "status-approved"
                          : leave.status === "Rejected"
                            ? "status-rejected"
                            : "status-pending"
                      }
                    >
                      {leave.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="approve-btn"
                      onClick={() => updateStatus(leave.id, "Approved")}
                    >
                      ✔ Approve
                    </button>

                    <button
                      className="reject-btn"
                      onClick={() => updateStatus(leave.id, "Rejected")}
                    >
                      ✖ Reject
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteLeave(leave.id)}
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
              Showing <strong>{filteredLeaves.length}</strong> of{" "}
              <strong>{leaves.length}</strong> Leave Records
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Leave;
