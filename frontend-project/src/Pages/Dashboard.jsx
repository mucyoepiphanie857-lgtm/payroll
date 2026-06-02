import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./Dashboard.css";

export default function Dashboard() {

  const navigate = useNavigate();

  // Protect dashboard
  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      navigate("/");
    }
  }, []);

  return (
    <div className="dashboard-container">

      {/* WELCOME */}
      <h2 className="dashboard-title">
        WELCOME HERE 👋
      </h2>

    </div>
  );
}