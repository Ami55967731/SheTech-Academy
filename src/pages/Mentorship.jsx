import { useNavigate } from "react-router-dom";

export default function Mentorship() {
  const navigate = useNavigate();

  return (
    <div className="mentorship-page" style={{ paddingTop: 40 }}>
      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7c3aed15 0%, #ec489915 100%)" }}>
        <div className="container">
          <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 20 }}>
            Learn from <span style={{ background: "linear-gradient(90deg, #7C3AED, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Industry Experts</span>
          </h1>
          <p style={{ fontSize: 18, color: "#6b7280", maxWidth: 600, marginBottom: 32 }}>
            Our mentorship program connects you with experienced tech professionals who guide you step-by-step toward your career goals.
          </p>
          <button className="btn-primary btn-large" onClick={() => navigate('/login')}>
            Book Your First Session →
          </button>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 12, textAlign: "center" }}>
            What You'll Get
          </h2>
          <p style={{ textAlign: "center", color: "#6b7280", marginBottom: 60, maxWidth: 600, margin: "0 auto" }}>
            Personalized guidance tailored to your learning goals and pace.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {[
              {
                icon: "👨‍💼",
                title: "1-on-1 Sessions",
                desc: "Personal time with mentors focused on your specific goals and challenges."
              },
              {
                icon: "📋",
                title: "Project Feedback",
                desc: "Get constructive feedback on your projects and portfolio work."
              },
              {
                icon: "💼",
                title: "Career Guidance",
                desc: "Navigate career transitions, interviews, and professional growth."
              },
              {
                icon: "🎯",
                title: "Real-World Experience",
                desc: "Learn industry best practices and real-world problem-solving."
              },
              {
                icon: "📈",
                title: "Skill Development",
                desc: "Targeted learning plans to develop in-demand technical skills."
              },
              {
                icon: "🤝",
                title: "Networking",
                desc: "Build relationships with mentors and peers in your field."
              }
            ].map((item, i) => (
              <div key={i} style={{
                padding: 32,
                background: "white",
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                textAlign: "center",
                border: "1px solid #f3f4f6"
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ color: "#6b7280", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            How It Works
          </h2>

          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            {[
              { step: 1, title: "Choose Your Mentor", desc: "Browse mentors by expertise, industry, and experience level." },
              { step: 2, title: "Schedule Session", desc: "Pick a time that works for you and book a session." },
              { step: 3, title: "Prepare & Connect", desc: "Submit your questions or projects before the session." },
              { step: 4, title: "Learn & Grow", desc: "Meet with your mentor and gain valuable insights." }
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 24, marginBottom: i < 3 ? 40 : 0 }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #7C3AED, #EC4899)",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 20,
                  flexShrink: 0
                }}>
                  {item.step}
                </div>
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ color: "#6b7280", lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 12, textAlign: "center" }}>
            Our Top Mentors
          </h2>
          <p style={{ textAlign: "center", color: "#6b7280", marginBottom: 60, maxWidth: 600, margin: "0 auto" }}>
            Learn from professionals at leading tech companies worldwide.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
            {[
              { name: "Chiamaka Azora", role: "Senior Software Engineer @ Google", specialty: "Web Development, React" },
              { name: "Ifebuchechukwu Digwu", role: "Lead UX Designer @ Figma", specialty: "UI/UX Design, Figma" },
              { name: "Chioma Samson", role: "Data Scientist @ Microsoft", specialty: "Data Science, Python, ML" },
              { name: "Charisma Diallo", role: "Product Manager @ Stripe", specialty: "Product Management, Agile" }
            ].map((mentor, i) => (
              <div key={i} style={{
                padding: 24,
                background: "white",
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                border: "1px solid #f3f4f6"
              }}>
                <div style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #7C3AED, #EC4899)",
                  margin: "0 auto 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: 32,
                  fontWeight: 700
                }}>
                  {mentor.name.charAt(0)}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 600, textAlign: "center", marginBottom: 4 }}>{mentor.name}</h3>
                <p style={{ fontSize: 14, color: "#7C3AED", textAlign: "center", marginBottom: 12, fontWeight: 500 }}>{mentor.role}</p>
                <p style={{ fontSize: 14, color: "#6b7280", textAlign: "center" }}>{mentor.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0", background: "linear-gradient(135deg, #7C3AED, #EC4899)", color: "white" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 20 }}>Ready to Get Started?</h2>
          <p style={{ fontSize: 18, marginBottom: 32, opacity: 0.95 }}>
            Book your first mentorship session today and accelerate your growth.
          </p>
          <button 
            onClick={() => navigate('/login')}
            style={{
              padding: "12px 32px",
              background: "white",
              color: "#7C3AED",
              border: "none",
              borderRadius: 8,
              fontSize: 16,
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Book Now →
          </button>
        </div>
      </section>
    </div>
  );
}
