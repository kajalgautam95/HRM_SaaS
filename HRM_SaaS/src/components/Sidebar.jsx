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
          <Link to="/payroll">💰 Payroll</Link>
        </li>
        <li>
          <Link to="/attendance">🕒 Attendance</Link>
        </li>
        <li>
          <Link to="/departments">🏢 Departments</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
