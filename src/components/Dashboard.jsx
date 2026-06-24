import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { courses } from "../data/courses";
import "../styles/Dashboard.css";
import logo from "../assets/shetech.png";

export default function Dashboard() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0]);
  const location = useLocation();
  const navigate = useNavigate();
  const userFromStorage = JSON.parse(localStorage.getItem("shetech_user") || "null");

  useEffect(() => {
    if (location.state?.gotoProfile) {
      setTimeout(() => {
        navigate('/profile', { state: { name: location.state.name, email: location.state.email } });
      }, 100);
    }
  }, [location.state?.gotoProfile, navigate]);

  const userName = location.state?.name || userFromStorage?.name || "Student";
  const userEmail = location.state?.email || userFromStorage?.email || "";
  const userCourse = location.state?.course || "";
  const userCountry = location.state?.country || "";

  const logout = () => {
    localStorage.removeItem("shetech_user");
    localStorage.removeItem("shetech_streak");
    localStorage.removeItem("shetech_checked_today");
    navigate('/');
  };

  return (
    <div className="dashboard">

      {/* HEADER */}
      <header className="header">
        <div className="logo-section">
          <img src={logo} alt="SheTech" className="logo" />
          <div>
            <h2>SheTech Academy</h2>
            <p>Empowering Women Through Technology</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn-outline" onClick={() => navigate('/profile', { state: { name: userName, email: userEmail } })}>
            View Profile
          </button>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      {/* BODY GRID */}
      <div className="body-grid">

        {/* LEFT COLUMN */}
        <div className="left-col">

          {/* WELCOME */}
          <div className="welcome-card">
            <h1>Welcome, {userName} 👋</h1>
            {userEmail && <p>Email: {userEmail}</p>}
            {userCountry && <p>Country: {userCountry}</p>}
            {userCourse && <p>Registered Course: <strong>{userCourse}</strong></p>}
            <p>Continue your learning journey today.</p>
          </div>

          {/* COURSE SELECTION */}
          <div className="course-list">
            <h2>Available Courses</h2>
            {courses.map((course) => (
              <button
                key={course.id}
                className={`course-btn${selectedCourse.id === course.id ? " active" : ""}`}
                onClick={() => setSelectedCourse(course)}
              >
                {course.title}
              </button>
            ))}
          </div>

          {/* CURRICULUM */}
          <div className="curriculum">
            <h2>{selectedCourse.title}</h2>
            <h3>Curriculum</h3>
            <ul>
              {selectedCourse.curriculum.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          {/* VIDEO */}
          <div className="video-section">
            <h2>Course Video</h2>
            <iframe
              width="100%"
              height="400"
              src={selectedCourse.video}
              title="Course Video"
              allowFullScreen
            />
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="right-col">

          {/* PROFILE */}
          <div className="profile-card">
            <img
              src={userFromStorage?.avatar || "https://i.pravatar.cc/150?d=avataaars"}
              alt="profile"
              className="profile-img"
            />
            <h3>{userName}</h3>
            <button onClick={() => navigate('/profile', { state: { name: userName, email: userEmail } })}>
              Edit Profile
            </button>
          </div>

          {/* STREAK */}
          <div className="streak">
            <h2>🔥 Daily Streak</h2>
            <h1>{localStorage.getItem("shetech_streak") || 0} Days</h1>
            <p>Keep learning daily to maintain your streak.</p>
          </div>

        </div>
      </div>
    </div>
  );
}