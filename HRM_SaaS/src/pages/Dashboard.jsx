import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <h1>Dashboard</h1>
          <p>Welcome to HRM SaaS 👋</p>

          <div className="cards">
            <div className="card">
              <h2>120</h2>
              <p>Total Employees</p>
            </div>

            <div className="card">
              <h2>15</h2>
              <p>Leave Requests</p>
            </div>

            <div className="card">
              <h2>₹5,20,000</h2>
              <p>Payroll</p>
            </div>

            <div className="card">
              <h2>8</h2>
              <p>Departments</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
