import { useNavigate } from "react-router-dom";

export default function CTA() {
  const navigate = useNavigate();
//* decorative bg with no text use to produce gradient/blur effects*//
  return (
    <section className="cta-section">
      
      <div className="cta-bg cta-bg-1" /> 
      <div className="cta-bg cta-bg-2" />

      <div className="cta-container">
        {/* LEFT SIDE */}
        <div className="cta-left">
          <span className="cta-badge">Join Us Today</span>

          <h2 className="cta-title">
            Ready to start your
            <br />
            <span className="cta-gradient">
              tech journey?
            </span>
          </h2>

          <p className="cta-text">
            Join 2,500+ women already building their futures with SheTech Academy.
            No prior experience needed - just your ambition.
          </p>

          <div className="cta-buttons">
            <button
              className="cta-primary-btn"
              onClick={() => navigate("/login")}
            >
              Get Started Free
            </button>

            <button
              className="cta-secondary-btn"
              onClick={() => {
                const mentorSection = document.getElementById("mentors");
                if (mentorSection) {
                  mentorSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }
              }}
            >
              Talk to a Mentor
            </button>
          </div>

          <div className="cta-avatars">
            <div className="avatar-stack">
              {["A", "B", "C", "D"].map((l, i) => (
                <div
                  key={i}
                  className="cta-avatar"
                  style={{ left: i * 28 }}
                >
                  {l}
                </div>
              ))}
            </div>

            <span className="cta-small-text">
              Join 2,500+ learners this month
            </span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="cta-right">
          <div className="cta-card">
            <div className="cta-icon">🎓</div>

            <div className="cta-card-header">
              <h3>Start Learning Today</h3>
              <p>Flexible schedules - Self-paced</p>
            </div>

            <div className="cta-list">
              {[
                "Access 60+ courses",
                "1-on-1 mentorship",
                "Job placement support",
                "Lifetime community access",
              ].map((item) => (
                <div key={item} className="cta-item">
                  <span className="cta-check">✓</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>

            <button
              className="cta-full-btn"
              onClick={() => navigate("/login")}
            >
              Apply Now - It's Free
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}