import "./App.css";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Leave from "./pages/Leave";
import Payroll from "./pages/Payroll";
import Attendance from "./pages/Attendance";
import Departments from "./pages/Departments";
import Designation from "./pages/Designation";
import Recruitment from "./pages/Recruitment";
import Performance from "./pages/Performance";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Holidays from "./pages/Holidays";
import Notices from "./pages/Notices";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import Logout from "./pages/Logout";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/employees" element={<Employees />} />
      <Route path="/leave" element={<Leave />} />
      <Route path="/payroll" element={<Payroll />} />
      <Route path="/attendance" element={<Attendance />} />
      <Route path="/departments" element={<Departments />} />
      <Route path="/designation" element={<Designation />} />
      <Route path="/recruitment" element={<Recruitment />} />
      <Route path="/performance" element={<Performance />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/holidays" element={<Holidays />} />
      <Route path="/notices" element={<Notices />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/logout" element={<Logout />} />
    </Routes>
  );
}

export default App;
