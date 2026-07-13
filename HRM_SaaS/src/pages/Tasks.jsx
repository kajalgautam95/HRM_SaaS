import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
function Tasks() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      taskName: "Design Login Page",
      project: "HRM SaaS",
      assignedTo: "Kajal Gautam",
      priority: "High",
      dueDate: "2026-07-20",
      status: "In Progress",
    },
    {
      id: 2,
      taskName: "Employee CRUD",
      project: "HRM SaaS",
      assignedTo: "Amit Kumar",
      priority: "Medium",
      dueDate: "2026-07-25",
      status: "Pending",
    },
  ]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    id: "",
    taskName: "",
    project: "",
    assignedTo: "",
    priority: "",
    dueDate: "",
    status: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const saveTask = () => {
    // Required Fields Validation
    if (
      !formData.id ||
      !formData.taskName.trim() ||
      !formData.project ||
      !formData.assignedTo.trim() ||
      !formData.priority ||
      !formData.dueDate ||
      !formData.status
    ) {
      alert("Please fill all required fields");
      return;
    }

    // Task Name Validation
    if (formData.taskName.trim().length < 3) {
      alert("Task name must be at least 3 characters");
      return;
    }

    // Duplicate Task ID Validation
    if (tasks.some((item) => item.id == formData.id && item.id !== editId)) {
      alert("Task ID already exists");
      return;
    }

    // Update Task
    if (editId !== null) {
      setTasks(tasks.map((item) => (item.id === editId ? formData : item)));
    } else {
      // Add Task
      setTasks([...tasks, formData]);
    }

    // Reset Form
    setFormData({
      id: "",
      taskName: "",
      project: "",
      assignedTo: "",
      priority: "",
      dueDate: "",
      status: "",
    });

    setEditId(null);
    setShowModal(false);
  };
  // Edit Task
  const editTask = (item) => {
    setFormData(item);
    setEditId(item.id);
    setShowModal(true);
  };

  // Delete Task
  const deleteTask = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (confirmDelete) {
      setTasks(tasks.filter((item) => item.id !== id));
    }
  };

  // Search Task
  const filteredTasks = tasks.filter((item) =>
    item.taskName.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <div className="page-header">
            <div>
              <h1>Tasks Management</h1>
              <p>Total Tasks : {tasks.length}</p>
            </div>

            <button
              className="add-btn"
              onClick={() => {
                setShowModal(true);
                setEditId(null);

                setFormData({
                  id: "",
                  taskName: "",
                  project: "",
                  assignedTo: "",
                  priority: "",
                  dueDate: "",
                  status: "",
                });
              }}
            >
              + Add Task
            </button>
          </div>

          <input
            className="search-box"
            type="text"
            placeholder="🔍 Search Task..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>{editId !== null ? "Edit Task" : "Add Task"}</h2>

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
                    placeholder="Task ID"
                    value={formData.id}
                    onChange={handleChange}
                    disabled={editId !== null}
                  />

                  <input
                    type="text"
                    name="taskName"
                    placeholder="Task Name"
                    value={formData.taskName}
                    onChange={handleChange}
                  />

                  <select
                    name="project"
                    value={formData.project}
                    onChange={handleChange}
                  >
                    <option value="">Select Project</option>
                    <option value="HRM SaaS">HRM SaaS</option>
                    <option value="Employee Portal">Employee Portal</option>
                    <option value="Payroll System">Payroll System</option>
                    <option value="CRM System">CRM System</option>
                  </select>

                  <input
                    type="text"
                    name="assignedTo"
                    placeholder="Assigned To"
                    value={formData.assignedTo}
                    onChange={handleChange}
                  />

                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option value="">Select Priority</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>

                  <input
                    type="date"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                  />

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div className="modal-footer">
                  <button className="save-btn" onClick={saveTask}>
                    {editId !== null ? "Update Task" : "Save Task"}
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
                <th>Task Name</th>
                <th>Project</th>
                <th>Assigned To</th>
                <th>Priority</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Action</th>
                <th>Total Tasks</th>
              </tr>
            </thead>

            <tbody>
              {filteredTasks.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>

                  <td>{item.taskName}</td>

                  <td>{item.project}</td>

                  <td>{item.assignedTo}</td>

                  <td>{item.priority}</td>

                  <td>{item.dueDate}</td>
                  <td>15 </td>

                  <td>{item.status}</td>

                  <td>
                    <button className="edit-btn" onClick={() => editTask(item)}>
                      ✏ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(item.id)}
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
              Showing <strong>{filteredTasks.length}</strong> of{" "}
              <strong>{tasks.length}</strong> Tasks
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tasks;
