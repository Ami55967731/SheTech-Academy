import { useNavigate } from "react-router-dom";

export default function CourseCard({
  title,
  category,
  level,
  duration,
  students,
  rating,
  image,
  instructor,
  onClick,
}) {
  const navigate = useNavigate();

  const levelColor =
    {
      Beginner: "#10B981",
      Intermediate: "#F59E0B",
      Advanced: "#EF4444",
    }[level] || "#7C3AED";

  return (
    <article className="course-card" onClick={onClick}>
      {/* IMAGE SECTION */}
      <div className="course-image-wrapper">
        <img src={image} alt={title} className="course-image" />

        <span className="course-category">{category}</span>

        <div className="course-rating">
          ⭐ {rating}
        </div>
      </div>

      {/* CONTENT */}
      <div className="course-content">
        <h3 className="course-title">{title}</h3>

        <div className="course-meta">
          <span
            className="course-level"
            style={{
              color: levelColor,
              backgroundColor: levelColor + "22",
            }}
          >
            {level}
          </span>

          <span className="course-item">⏱ {duration}</span>
          <span className="course-item">👥 {students} students</span>
        </div>

        {/* INSTRUCTOR + BUTTON */}
        <div className="course-footer">
          <div className="instructor">
            <div className="avatar">{instructor.charAt(0)}</div>
            <div className="name">{instructor}</div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navigate("/login");
            }}
            className="btn-primary"
          >
            Enroll Now
          </button>
        </div>
      </div>
    </article>
  );
}