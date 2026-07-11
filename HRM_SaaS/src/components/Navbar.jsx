import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="navbar-left">
        <h2>HRM SaaS Dashboard</h2>
      </div>

      <div className="navbar-right">
        <span className="admin-name">👤 Admin</span>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
