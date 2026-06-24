import { useNavigate } from "react-router-dom";
import "../styles/RegistrationSuccess.css";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">

        <div className="dashboard-icon">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>

        <h1 className="dashboard-title">
          Welcome to your <span className="gradient">Dashboard</span>
        </h1>

        <p className="dashboard-subtitle">
          Your registration is complete. Our team will guide you through your learning journey at SheTech Academy.
        </p>

        <div className="dashboard-actions">
          <button
            className="btn-primary"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>

          <button
            className="btn-secondary"
            onClick={() => navigate("/dashboard")}
          >
            Explore Courses
          </button>
        </div>

      </div>
    </div>
  );
}