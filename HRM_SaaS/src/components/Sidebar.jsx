import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">HRM SaaS</h2>

      <ul className="menu">
        <li>
          <Link to="/dashboard">🏠 Dashboard</Link>
        </li>

        <li>
          <Link to="/employees">👨‍💼 Employees</Link>
        </li>

        <li>
          <Link to="/leave">📅 Leave</Link>
        </li>

        <li>
          <Link to="/payroll">💰Payroll</Link>
        </li>
        <li>
          <Link to="/attendance">🕒 Attendance</Link>
        </li>
        <li>
          <Link to="/departments">🏢 Departments</Link>
        </li>
        <li>
          <Link to="/designation">💼 Designation</Link>
        </li>
        <li>
          <Link to="/recruitment">📋 Recruitment</Link>
        </li>
        <li>
          <Link to="/performance">📈 Performance</Link>
        </li>
        <li>
          <Link to="/projects">📁 Projects</Link>
        </li>
        <li>
          <Link to="/tasks">✅ Tasks</Link>
        </li>
        <li>
          <Link to="/holidays">🎉 Holidays</Link>
        </li>
        <li>
          <Link to="/notices">📢 Notices</Link>
        </li>
        <li>
          <Link to="/reports">📊 Reports</Link>
        </li>
        <li>
          <Link to="/settings">⚙️ Settings</Link>
        </li>
        <li>
          <Link to="/profile">👤 Profile</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
