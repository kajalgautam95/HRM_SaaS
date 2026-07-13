import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
function Notices() {
  const [notices, setNotices] = useState([
    {
      id: 1,
      title: "Office Holiday",
      category: "Holiday",
      publishDate: "2026-08-15",
      status: "Published",
    },
    {
      id: 2,
      title: "Monthly Meeting",
      category: "Meeting",
      publishDate: "2026-08-20",
      status: "Draft",
    },
  ]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    category: "",
    publishDate: "",
    status: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const saveNotice = () => {
    // Required Fields Validation
    if (
      !formData.id ||
      !formData.title.trim() ||
      !formData.category ||
      !formData.publishDate ||
      !formData.status
    ) {
      alert("Please fill all required fields");
      return;
    }

    // Notice Title Validation
    if (formData.title.trim().length < 3) {
      alert("Notice title must be at least 3 characters");
      return;
    }

    // Duplicate ID Validation
    if (notices.some((item) => item.id == formData.id && item.id !== editId)) {
      alert("Notice ID already exists");
      return;
    }

    // Update Notice
    if (editId !== null) {
      setNotices(notices.map((item) => (item.id === editId ? formData : item)));
    } else {
      // Add Notice
      setNotices([...notices, formData]);
    }

    // Reset Form
    setFormData({
      id: "",
      title: "",
      category: "",
      publishDate: "",
      status: "",
    });

    setEditId(null);
    setShowModal(false);
  };
  // Edit Notice
  const editNotice = (item) => {
    setFormData(item);
    setEditId(item.id);
    setShowModal(true);
  };

  // Delete Notice
  const deleteNotice = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this notice?",
    );

    if (confirmDelete) {
      setNotices(notices.filter((item) => item.id !== id));
    }
  };

  // Search Notice
  const filteredNotices = notices.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <div className="page-header">
            <div>
              <h1>Notices Management</h1>
              <p>Total Notices : {notices.length}</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                setShowModal(true);
                setEditId(null);

                setFormData({
                  id: "",
                  title: "",
                  category: "",
                  publishDate: "",
                  status: "",
                });
              }}
            >
              + Add Notice
            </button>
          </div>

          <input
            className="search-box"
            type="text"
            placeholder="🔍 Search Notice..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>{editId !== null ? "Edit Notice" : "Add Notice"}</h2>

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
                    placeholder="Notice ID"
                    value={formData.id}
                    onChange={handleChange}
                    disabled={editId !== null}
                  />

                  <input
                    type="text"
                    name="title"
                    placeholder="Notice Title"
                    value={formData.title}
                    onChange={handleChange}
                  />

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="">Select Category</option>
                    <option value="Holiday">Holiday</option>
                    <option value="Meeting">Meeting</option>
                    <option value="Announcement">Announcement</option>
                    <option value="Event">Event</option>
                    <option value="General">General</option>
                  </select>

                  <input
                    type="date"
                    name="publishDate"
                    value={formData.publishDate}
                    onChange={handleChange}
                  />

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="">Select Status</option>
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={saveNotice}>
                    {editId !== null ? "Update Notice" : "Save Notice"}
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
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>{editId !== null ? "Edit Notice" : "Add Notice"}</h2>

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
                    placeholder="Notice ID"
                    value={formData.id}
                    onChange={handleChange}
                    disabled={editId !== null}
                  />

                  <input
                    type="text"
                    name="title"
                    placeholder="Notice Title"
                    value={formData.title}
                    onChange={handleChange}
                  />

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="">Select Category</option>
                    <option value="Holiday">Holiday</option>
                    <option value="Meeting">Meeting</option>
                    <option value="Announcement">Announcement</option>
                    <option value="Event">Event</option>
                    <option value="General">General</option>
                  </select>

                  <input
                    type="date"
                    name="publishDate"
                    value={formData.publishDate}
                    onChange={handleChange}
                  />

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="">Select Status</option>
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={saveNotice}>
                    {editId !== null ? "Update Notice" : "Save Notice"}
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
                <th>Notice Title</th>
                <th>Category</th>
                <th>Publish Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredNotices.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>{item.title}</td>

                  <td>{item.category}</td>

                  <td>{item.publishDate}</td>

                  <td>{item.status}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editNotice(item)}
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteNotice(item.id)}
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
              Showing <strong>{filteredNotices.length}</strong> of{" "}
              <strong>{notices.length}</strong> Notices
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Notices;
