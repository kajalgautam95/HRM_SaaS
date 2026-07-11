import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Attendance() {
  const [attendance, setAttendance] = useState([
    {
      id: 1,
      employee: "Kajal Gautam",
      date: "2026-07-11",
      checkIn: "09:00",
      checkOut: "06:00",
      status: "Present",
    },
    {
      id: 2,
      employee: "Amit Kumar",
      date: "2026-07-11",
      checkIn: "--",
      checkOut: "--",
      status: "Absent",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    id: "",
    employee: "",
    date: "",
    checkIn: "",
    checkOut: "",
    status: "Present",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const saveAttendance = () => {
    if (!formData.id || !formData.employee || !formData.date) {
      alert("Please fill all required fields");
      return;
    }

    if (editId !== null) {
      setAttendance(
        attendance.map((item) => (item.id === editId ? formData : item)),
      );
    } else {
      setAttendance([...attendance, formData]);
    }

    setFormData({
      id: "",
      employee: "",
      date: "",
      checkIn: "",
      checkOut: "",
      status: "Present",
    });

    setEditId(null);
    setShowModal(false);
  };

  const editAttendance = (item) => {
    setFormData(item);
    setEditId(item.id);
    setShowModal(true);
  };

  const deleteAttendance = (id) => {
    setAttendance(attendance.filter((item) => item.id !== id));
  };

  const filteredAttendance = attendance.filter((item) =>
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
              <h1>Attendance Management</h1>
              <p>Total Attendance Records: {attendance.length}</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                setShowModal(true);
                setEditId(null);

                setFormData({
                  id: "",
                  employee: "",
                  date: "",
                  checkIn: "",
                  checkOut: "",
                  status: "Present",
                });
              }}
            >
              + Mark Attendance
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
                  <h2>
                    {editId !== null ? "Edit Attendance" : "Mark Attendance"}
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
                    placeholder="Employee ID"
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
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                  />

                  <input
                    type="time"
                    name="checkIn"
                    value={formData.checkIn}
                    onChange={handleChange}
                  />

                  <input
                    type="time"
                    name="checkOut"
                    value={formData.checkOut}
                    onChange={handleChange}
                  />

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Half Day">Half Day</option>
                    <option value="Work From Home">Work From Home</option>
                  </select>
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={saveAttendance}>
                    {editId !== null ? "Update Attendance" : "Save Attendance"}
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
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredAttendance.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>{item.employee}</td>

                  <td>{item.date}</td>

                  <td>{item.checkIn}</td>

                  <td>{item.checkOut}</td>

                  <td>
                    <span
                      className={
                        item.status === "Present"
                          ? "status-approved"
                          : item.status === "Absent"
                            ? "status-rejected"
                            : "status-pending"
                      }
                    >
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editAttendance(item)}
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteAttendance(item.id)}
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
              Showing <strong>{filteredAttendance.length}</strong> of{" "}
              <strong>{attendance.length}</strong> Attendance Records
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Attendance;
