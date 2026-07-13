import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Holidays() {
  const [holidays, setHolidays] = useState([
    {
      id: 1,
      holidayName: "Independence Day",
      date: "2026-08-15",
      day: "Saturday",
      type: "National",
    },
    {
      id: 2,
      holidayName: "Diwali",
      date: "2026-11-08",
      day: "Sunday",
      type: "Festival",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    id: "",
    holidayName: "",
    date: "",
    day: "",
    type: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const saveHoliday = () => {
    if (
      !formData.id ||
      !formData.holidayName.trim() ||
      !formData.date ||
      !formData.day ||
      !formData.type
    ) {
      alert("Please fill all required fields");
      return;
    }

    if (editId !== null) {
      setHolidays(
        holidays.map((item) => (item.id === editId ? formData : item)),
      );
    } else {
      setHolidays([...holidays, formData]);
    }

    setFormData({
      id: "",
      holidayName: "",
      date: "",
      day: "",
      type: "",
    });

    setEditId(null);
    setShowModal(false);
  };
  const editHoliday = (item) => {
    setFormData(item);
    setEditId(item.id);
    setShowModal(true);
  };

  const deleteHoliday = (id) => {
    if (window.confirm("Are you sure you want to delete this holiday?")) {
      setHolidays(holidays.filter((item) => item.id !== id));
    }
  };

  const filteredHolidays = holidays.filter((item) =>
    item.holidayName.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <div className="page-header">
            <div>
              <h1>Holiday Management</h1>
              <p>Total Holidays : {holidays.length}</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                setShowModal(true);
                setEditId(null);

                setFormData({
                  id: "",
                  holidayName: "",
                  date: "",
                  day: "",
                  type: "",
                });
              }}
            >
              + Add Holiday
            </button>
          </div>

          <input
            className="search-box"
            type="text"
            placeholder="🔍 Search Holiday..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>{editId !== null ? "Edit Holiday" : "Add Holiday"}</h2>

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
                    placeholder="Holiday ID"
                    value={formData.id}
                    onChange={handleChange}
                    disabled={editId !== null}
                  />

                  <input
                    type="text"
                    name="holidayName"
                    placeholder="Holiday Name"
                    value={formData.holidayName}
                    onChange={handleChange}
                  />

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="day"
                    placeholder="Day"
                    value={formData.day}
                    onChange={handleChange}
                  />

                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                  >
                    <option value="">Select Holiday Type</option>
                    <option value="National">National</option>
                    <option value="Festival">Festival</option>
                    <option value="Company Holiday">Company Holiday</option>
                    <option value="Optional Holiday">Optional Holiday</option>
                  </select>
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={saveHoliday}>
                    {editId !== null ? "Update Holiday" : "Save Holiday"}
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
                <th>Holiday Name</th>
                <th>Date</th>
                <th>Day</th>
                <th>Type</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredHolidays.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>{item.holidayName}</td>

                  <td>{item.date}</td>

                  <td>{item.day}</td>

                  <td>{item.type}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editHoliday(item)}
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteHoliday(item.id)}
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
              Showing <strong>{filteredHolidays.length}</strong> of{" "}
              <strong>{holidays.length}</strong> Holidays
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Holidays;
