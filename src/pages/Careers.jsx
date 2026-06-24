import { useNavigate } from "react-router-dom";

export default function Careers() {
  const navigate = useNavigate();

  return (
    <div className="careers-page" style={{ paddingTop: 40 }}>
      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7c3aed15 0%, #ec489915 100%)" }}>
        <div className="container">
          <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 20 }}>
            Join Our Growing Team
          </h1>
          <p style={{ fontSize: 18, color: "#6b7280", maxWidth: 600, marginBottom: 32 }}>
            Help us empower the next generation of tech professionals. We're looking for passionate individuals who want to make a global impact.
          </p>
          <button className="btn-primary btn-large" onClick={() => navigate('/contact')}>
            View Open Positions →
          </button>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 12, textAlign: "center" }}>
            Open Positions
          </h2>
          <p style={{ textAlign: "center", color: "#6b7280", marginBottom: 60, maxWidth: 600, margin: "0 auto" }}>
            We're hiring talented individuals across multiple roles.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {[
              {
                icon: "👨‍🏫",
                title: "Course Instructors",
                location: "Remote",
                type: "Full-time / Part-time",
                desc: "Create and deliver engaging courses in web development, design, data science, and more.",
                skills: ["Teaching experience", "Tech expertise", "Curriculum design", "Communication"]
              },
              {
                icon: "💻",
                title: "Full Stack Developers",
                location: "Remote / Lagos, Nigeria",
                type: "Full-time",
                desc: "Build and maintain our learning platform, APIs, and web infrastructure.",
                skills: ["React", "Node.js", "Database design", "API development"]
              },
              {
                icon: "🎨",
                title: "UI/UX Designers",
                location: "Remote",
                type: "Full-time",
                desc: "Design beautiful, intuitive interfaces for our platform and educational content.",
                skills: ["Figma", "User research", "Design systems", "Prototyping"]
              },
              {
                icon: "🤝",
                title: "Community Managers",
                location: "Remote",
                type: "Full-time",
                desc: "Build and nurture our global community of learners and professionals.",
                skills: ["Community engagement", "Social media", "Event management", "Storytelling"]
              },
              {
                icon: "📝",
                title: "Content Creators",
                location: "Remote",
                type: "Full-time / Part-time",
                desc: "Write tutorials, blog posts, and educational content for our community.",
                skills: ["Technical writing", "SEO", "Content strategy", "Research"]
              },
              {
                icon: "📊",
                title: "Data Analysts",
                location: "Remote",
                type: "Full-time",
                desc: "Analyze user data and provide insights to improve our platform and courses.",
                skills: ["SQL", "Python", "Data visualization", "Analytics tools"]
              }
            ].map((job, i) => (
              <div key={i} style={{
                padding: 32,
                background: "white",
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                border: "1px solid #f3f4f6"
              }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>{job.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 4 }}>{job.title}</h3>
                <p style={{ fontSize: 14, color: "#7C3AED", fontWeight: 500, marginBottom: 12 }}>
                  {job.location} • {job.type}
                </p>
                <p style={{ color: "#6b7280", marginBottom: 16, lineHeight: 1.6 }}>{job.desc}</p>
                <div style={{ paddingTop: 16, borderTop: "1px solid #e5e7eb", marginBottom: 16 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 8 }}>Key skills:</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {job.skills.map((skill, j) => (
                      <span key={j} style={{
                        fontSize: 12,
                        background: "#f0f0f8",
                        padding: "4px 10px",
                        borderRadius: 6,
                        color: "#7C3AED"
                      }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/contact')}
                  className="btn-primary"
                  style={{ width: "100%" }}
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            Why Work With Us?
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
            {[
              { icon: "🌍", title: "Global Impact", desc: "Be part of a mission empowering 50K+ students across 45+ countries." },
              { icon: "🏡", title: "Remote Friendly", desc: "Work from anywhere. Flexible schedules and work-life balance." },
              { icon: "💪", title: "Growth Opportunities", desc: "Learn, develop new skills, and advance your career with us." },
              { icon: "🤝", title: "Supportive Team", desc: "Join a collaborative team that values diversity and inclusion." },
              { icon: "💰", title: "Competitive Comp", desc: "Competitive salaries, benefits, and professional development." },
              { icon: "🎯", title: "Meaningful Work", desc: "Make a real difference in the lives of aspiring tech professionals." }
            ].map((benefit, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{benefit.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{benefit.title}</h3>
                <p style={{ color: "#6b7280", lineHeight: 1.6 }}>{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7C3AED, #EC4899)", color: "white" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 20 }}>Ready to Join Us?</h2>
          <p style={{ fontSize: 18, marginBottom: 32, opacity: 0.95 }}>
            Send us your resume and let's talk about how you can help us change lives through education.
          </p>
          <button 
            onClick={() => navigate('/contact')}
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
            Apply Now →
          </button>
        </div>
      </section>
    </div>
  );
}
