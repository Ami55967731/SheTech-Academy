import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { courses } from "../data/courses";
import "../styles/Profile.css";

export default function Profile() {
  const navigate = useNavigate();
  const location = useLocation();
  const initial = JSON.parse(localStorage.getItem("shetech_user") || "null") || {};

  const [name, setName] = useState(location.state?.name || initial.name || "Student");
  const [email, setEmail] = useState(location.state?.email || initial.email || "");
  const [avatar, setAvatar] = useState(initial.avatar || "https://i.pravatar.cc/150?d=avataaars");
  const [selectedCourse, setSelectedCourse] = useState(courses[0]);
  const [streak, setStreak] = useState(Number(localStorage.getItem("shetech_streak") || 0));
  const [checkedToday, setCheckedToday] = useState(JSON.parse(localStorage.getItem("shetech_checked_today") || "false"));
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    localStorage.setItem("shetech_user", JSON.stringify({ name, email, avatar }));
  }, [name, email, avatar]);

  useEffect(() => {
    localStorage.setItem("shetech_streak", String(streak));
  }, [streak]);

  useEffect(() => {
    localStorage.setItem("shetech_checked_today", JSON.stringify(checkedToday));
  }, [checkedToday]);

  const handleAvatar = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setAvatar(URL.createObjectURL(f));
  };

  const toggleTheme = () => {
    const next = document.documentElement.classList.toggle("dark");
    localStorage.setItem("shetech_theme_dark", String(next));
  };

  const handleLogout = () => {
    localStorage.removeItem("shetech_user");
    localStorage.removeItem("shetech_streak");
    localStorage.removeItem("shetech_checked_today");
    navigate("/");
  };

  return (
    <div className="profile-page">
      <div className="profile-container">

        {/* PROFILE HEADER */}
        <div className="profile-header">
          <div className="avatar-wrapper">
            <img src={avatar} alt="avatar" className="profile-avatar" />
            <label className="avatar-upload-btn">
              📷
              <input type="file" accept="image/*" onChange={handleAvatar} />
            </label>
          </div>

          <div className="profile-header-info">
            <h1 className="profile-name">{name}</h1>
            <p className="profile-email">{email}</p>
            <div className="profile-actions">
              <button className="btn-primary" onClick={() => setIsEditing(!isEditing)}>
                {isEditing ? "Save Changes" : "Edit Profile"}
              </button>
              <button className="btn-outline" onClick={() => navigate("/dashboard")}>
                Back to Dashboard
              </button>
              <button className="btn-danger-outline" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* EDIT SECTION */}
        {isEditing && (
          <section className="edit-section">
            <h2>Edit Your Profile</h2>
            <div className="edit-grid">
              <label className="form-group">
                <span>Full Name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                />
              </label>
              <label className="form-group">
                <span>Email</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="Enter your email"
                />
              </label>
            </div>
          </section>
        )}

        {/* MAIN GRID */}
        <div className="profile-grid">

          {/* COURSES */}
          <section className="courses-section">
            <h2>Your Enrolled Courses</h2>
            <div className="courses-list">
              {courses.map((course) => (
                <div key={course.id} className="course-card">
                  <h3 className="course-card-title">{course.title}</h3>

                  <p className="curriculum-label">Curriculum</p>
                  <div className="curriculum-grid">
                    {course.curriculum.map((item, idx) => (
                      <div key={idx} className="curriculum-chip">
                        <span className="chip-check">✓</span>
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="course-video-wrapper">
                    <iframe
                      width="100%"
                      height="100%"
                      src={course.video}
                      title={course.title}
                      allowFullScreen
                    />
                  </div>

                  <button className="btn-primary" onClick={() => setSelectedCourse(course)}>
                    Continue Learning
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* SIDEBAR */}
          <aside className="profile-sidebar">

            {/* STREAK */}
            <div className="streak-card">
              <h3>Daily Streak</h3>
              <div className="streak-number">{streak} 🔥</div>
              <p>Keep learning every day to build your streak!</p>
              <label className="streak-check">
                <input
                  type="checkbox"
                  checked={checkedToday}
                  onChange={(e) => {
                    const next = e.target.checked;
                    setCheckedToday(next);
                    if (next) setStreak((s) => s + 1);
                  }}
                />
                <span>Mark today's lesson complete</span>
              </label>
            </div>

            {/* QUICK ACTIONS */}
            <div className="sidebar-actions">
              <button className="btn-primary btn-full" onClick={() => navigate('/courses')}>
                + Add More Courses
              </button>
              <button className="btn-outline btn-full" onClick={() => navigate('/mentorship')}>
                Talk to a Mentor
              </button>
              <button className="btn-outline btn-full" onClick={toggleTheme}>
                🌙 Toggle Light / Dark Mode
              </button>
            </div>

          </aside>
        </div>

      </div>
    </div>
  );
}