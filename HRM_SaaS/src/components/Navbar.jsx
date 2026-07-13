import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/logout");
  };

  return (
    <div className="navbar">
      <div className="navbar-left">
        <h2>HRM SaaS Dashboard</h2>
      </div>

      <div className="navbar-right">
        <Link to="/profile" className="admin-name">
          👤 Admin
        </Link>
        <Link to="/settings" className="settings-btn">
          ⚙️ Settings
        </Link>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
