import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="top-bar">
      <h1>Payroll System</h1>
      <div className="button-container">
        <button className="dashboard-btn" onClick={() => navigate("/dashboard")}>
          Dashboard
        </button>
        <button className="dashboard-btn" onClick={() => navigate("/employee")}>
          Employee
        </button>
        <button className="dashboard-btn" onClick={() => navigate("/department")}>
          Department
        </button>
        <button className="dashboard-btn" onClick={() => navigate("/salary")}>
          Salary
        </button>
        <button className="dashboard-btn" onClick={() => navigate("/report")}>
          Report
        </button>
        <button className="dashboard-btn logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
