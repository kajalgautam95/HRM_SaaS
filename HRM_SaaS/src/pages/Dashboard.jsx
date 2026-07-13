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
              <h2>98</h2>
              <p>Present Today</p>
            </div>

            <div className="card">
              <h2>8</h2>
              <p>Departments</p>
            </div>

            <div className="card">
              <h2>15</h2>
              <p>Designations</p>
            </div>

            <div className="card">
              <h2>7</h2>
              <p>Active Recruitments</p>
            </div>

            <div className="card">
              <h2>95%</h2>
              <p>Performance Score</p>
            </div>

            <div className="card">
              <h2>12</h2>
              <p>Active Projects</p>
            </div>

            <div className="card">
              <h2>18</h2>
              <p>Pending Tasks</p>
            </div>

            <div className="card">
              <h2>12</h2>
              <p>Upcoming Holidays</p>
            </div>

            <div className="card">
              <h2>8</h2>
              <p>Active Notices</p>
            </div>
            <div className="card">
              <h2>25</h2>
              <p>Generated Reports</p>
            </div>
            <div className="card">
              <h2>1</h2>
              <p>Company Settings</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
