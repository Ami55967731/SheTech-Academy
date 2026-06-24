import { useNavigate } from "react-router-dom";

const mentors = [
  {
    name: "Chiamaka Azora",
    role: "Senior Software Engineer @ Google",
    experience: "9 years",
    teaches: ["Web Development", "React", "System Design"],
    bio: "Ex-startup CTO turned Googler. Passionate about teaching African women to code.",
    image: "/images/mentors/Chiamaka.jpeg",
    badge: "Dev Mentor",
  },
  {
    name: "Ifebuchechukwu Digwu",
    role: "Lead UX Designer @ Figma",
    experience: "7 years",
    teaches: ["UI/UX Design", "Figma", "Design Systems"],
    bio: "Helped build design systems used by millions worldwide. Design is everybodys superpower.",
    image: "/images/mentors/Ifebuchechukwu.jpeg",
    badge: "Design Mentor",
  },
  {
    name: "Chioma Samson",
    role: "Data Scientist @ Microsoft",
    experience: "6 years",
    teaches: ["Data Science", "Python", "Machine Learning"],
    bio: "Turning data into decisions. I mentor women who want to break into data careers.",
    image: "/images/mentors/Chioma.jpeg",
    badge: "Data Mentor",
  },
  {
    name: "Charisma Diallo",
    role: "Product Manager @ Stripe",
    experience: "8 years",
    teaches: ["Product Management", "Agile", "Career Pivots"],
    bio: "From Lagos to Silicon Valley. I help women navigate the PM track with confidence.",
    image: "/images/mentors/Charisma.jpeg",
    badge: "PM Mentor",
  },
];

export default function Mentors() {
  const navigate = useNavigate();

  return (
    <section id="mentors" className="mentors-section">
      <div className="mentors-header">

        <span className="section-badge">
          Meet the Mentors
        </span>

        <h2 className="mentors-title">
          Learn from <span>industry experts</span>
        </h2>

        <p className="mentors-subtitle">
          Our mentors are real professionals from top companies who volunteer their time to guide the next generation of women in tech.
        </p>
      </div>

      <div className="mentors-grid">
        {mentors.map((mentor, index) => (
          <article key={index} className="mentor-card">

            <img
              src={mentor.image}
              alt={`Photo of ${mentor.name}`}
              className="mentor-image"
            />

            <span className="mentor-badge">
              {mentor.badge}
            </span>

            <div className="mentor-content">

              <div>
                <h3 className="mentor-name">{mentor.name}</h3>
                <p className="mentor-role">{mentor.role}</p>
              </div>

              <p className="mentor-bio">{mentor.bio}</p>

              <div className="mentor-experience">
                ⏱ {mentor.experience} experience
              </div>

              <div className="mentor-tags">
                {mentor.teaches.map((topic) => (
                  <span key={topic} className="mentor-tag">
                    {topic}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="mentor-btn"
              >
                Book a Session
              </button>

            </div>
          </article>
        ))}
      </div>

      <div className="mentors-footer">
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="view-all-btn"
        >
          View All 120+ Mentors
        </button>
      </div>
    </section>
  );
}