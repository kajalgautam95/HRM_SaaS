import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
function Profile() {
  const [profiles, setProfiles] = useState([
    {
      id: 1,
      fullName: "Admin User",
      email: "admin@hrmsaas.com",
      phone: "9876543210",
      designation: "HR Manager",
      department: "Human Resources",
      status: "Active",
    },
  ]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    id: "",
    fullName: "",
    email: "",
    phone: "",
    designation: "",
    department: "",
    status: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const saveProfile = () => {
    // Required Fields Validation
    if (
      !formData.id ||
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.designation.trim() ||
      !formData.department.trim() ||
      !formData.status
    ) {
      alert("Please fill all required fields");
      return;
    }

    // Full Name Validation
    if (formData.fullName.trim().length < 3) {
      alert("Full name must be at least 3 characters");
      return;
    }

    // Duplicate ID Validation
    if (profiles.some((item) => item.id == formData.id && item.id !== editId)) {
      alert("Profile ID already exists");
      return;
    }

    // Update Profile
    if (editId !== null) {
      setProfiles(
        profiles.map((item) => (item.id === editId ? formData : item)),
      );
    } else {
      // Add Profile
      setProfiles([...profiles, formData]);
    }

    // Reset Form
    setFormData({
      id: "",
      fullName: "",
      email: "",
      phone: "",
      designation: "",
      department: "",
      status: "",
    });

    setEditId(null);
    setShowModal(false);
  };
  // Edit Profile
  const editProfile = (item) => {
    setFormData(item);
    setEditId(item.id);
    setShowModal(true);
  };

  // Delete Profile
  const deleteProfile = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this profile?",
    );

    if (confirmDelete) {
      setProfiles(profiles.filter((item) => item.id !== id));
    }
  };

  // Search Profile
  const filteredProfiles = profiles.filter((item) =>
    item.fullName.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <div className="page-header">
            <div>
              <h1>Profile Management</h1>
              <p>Total Profiles : {profiles.length}</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                setShowModal(true);
                setEditId(null);

                setFormData({
                  id: "",
                  fullName: "",
                  email: "",
                  phone: "",
                  designation: "",
                  department: "",
                  status: "",
                });
              }}
            >
              + Add Profile
            </button>
          </div>

          <input
            className="search-box"
            type="text"
            placeholder="🔍 Search Profile..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>{editId !== null ? "Edit Profile" : "Add Profile"}</h2>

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
                    placeholder="Profile ID"
                    value={formData.id}
                    onChange={handleChange}
                    disabled={editId !== null}
                  />

                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="designation"
                    placeholder="Designation"
                    value={formData.designation}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={formData.department}
                    onChange={handleChange}
                  />

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="">Select Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={saveProfile}>
                    {editId !== null ? "Update Profile" : "Save Profile"}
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
                <th>Full Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Designation</th>
                <th>Department</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredProfiles.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>{item.fullName}</td>

                  <td>{item.email}</td>

                  <td>{item.phone}</td>

                  <td>{item.designation}</td>

                  <td>{item.department}</td>

                  <td>{item.status}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editProfile(item)}
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteProfile(item.id)}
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
              Showing <strong>{filteredProfiles.length}</strong> of{" "}
              <strong>{profiles.length}</strong> Profiles
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
