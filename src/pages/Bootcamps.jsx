import { useNavigate } from "react-router-dom";

export default function Bootcamps() {
  const navigate = useNavigate();

  return (
    <div className="bootcamps-page" style={{ paddingTop: 40 }}>
      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7c3aed15 0%, #ec489915 100%)" }}>
        <div className="container">
          <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 20 }}>
            Intensive Tech Bootcamps
          </h1>
          <p style={{ fontSize: 18, color: "#6b7280", maxWidth: 600, marginBottom: 32 }}>
            Fast-track your tech career with project-based, industry-focused bootcamps. Gain job-ready skills in 4–12 weeks.
          </p>
          <button className="btn-primary btn-large" onClick={() => navigate('/login')}>
            Enroll in a Bootcamp →
          </button>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 12, textAlign: "center" }}>
            Available Bootcamps
          </h2>
          <p style={{ textAlign: "center", color: "#6b7280", marginBottom: 60, maxWidth: 600, margin: "0 auto" }}>
            Choose the bootcamp that matches your career goals.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {[
              {
                icon: "🌐",
                title: "Frontend Development Bootcamp",
                duration: "12 weeks",
                level: "Beginner to Intermediate",
                skills: ["HTML/CSS", "JavaScript", "React", "Responsive Design", "Web Performance"],
                price: "$499",
                desc: "Build modern, interactive web applications from scratch."
              },
              {
                icon: "🎨",
                title: "UI/UX Design Bootcamp",
                duration: "10 weeks",
                level: "Beginner to Intermediate",
                skills: ["Wireframing", "Prototyping", "Figma", "Design Systems", "User Research"],
                price: "$399",
                desc: "Master the principles of user-centered design and digital product creation."
              },
              {
                icon: "🔐",
                title: "Cybersecurity Essentials",
                duration: "8 weeks",
                level: "Beginner",
                skills: ["Network Security", "Ethical Hacking", "System Protection", "Threat Analysis", "Compliance"],
                price: "$549",
                desc: "Learn to protect digital assets and build secure systems."
              },
              {
                icon: "📊",
                title: "Data Science Bootcamp",
                duration: "12 weeks",
                level: "Intermediate",
                skills: ["Python", "Data Analysis", "Machine Learning", "Visualization", "SQL"],
                price: "$599",
                desc: "Transform data into actionable insights using modern tools and techniques."
              },
              {
                icon: "📱",
                title: "Mobile App Development",
                duration: "10 weeks",
                level: "Intermediate",
                skills: ["React Native", "App Architecture", "APIs", "Testing", "Deployment"],
                price: "$549",
                desc: "Build cross-platform mobile applications that users love."
              },
              {
                icon: "🚀",
                title: "Full Stack Development",
                duration: "16 weeks",
                level: "Intermediate to Advanced",
                skills: ["Frontend", "Backend", "Databases", "APIs", "Deployment"],
                price: "$799",
                desc: "Become a complete developer with front and backend expertise."
              }
            ].map((bootcamp, i) => (
              <div key={i} style={{
                padding: 32,
                background: "white",
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                border: "1px solid #f3f4f6",
                display: "flex",
                flexDirection: "column"
              }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>{bootcamp.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 4 }}>{bootcamp.title}</h3>
                <p style={{ fontSize: 14, color: "#7C3AED", fontWeight: 500, marginBottom: 16 }}>{bootcamp.duration}</p>
                <p style={{ color: "#6b7280", marginBottom: 12, lineHeight: 1.6 }}>{bootcamp.desc}</p>
                <p style={{ fontSize: 12, color: "#9ca3af", marginBottom: 16 }}>Level: {bootcamp.level}</p>
                <div style={{ marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid #e5e7eb" }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 8 }}>What you'll learn:</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {bootcamp.skills.map((skill, j) => (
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
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 24, fontWeight: 700, color: "#7C3AED" }}>{bootcamp.price}</span>
                  <button 
                    onClick={() => navigate('/login')}
                    className="btn-primary"
                    style={{ padding: "8px 16px", fontSize: 14 }}
                  >
                    Enroll
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            Why Choose SheTech Bootcamps?
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
            {[
              { icon: "⏱️", title: "Intensive & Focused", desc: "Project-based learning with real-world applications." },
              { icon: "👨‍🏫", title: "Expert Instructors", desc: "Learn from industry professionals with hands-on experience." },
              { icon: "💼", title: "Job Ready", desc: "Build a portfolio and get connected to job opportunities." },
              { icon: "🌍", title: "Global Community", desc: "Network with peers and mentors around the world." },
              { icon: "📜", title: "Certified", desc: "Receive a recognized completion certificate." },
              { icon: "⏰", title: "Flexible Schedule", desc: "Part-time and full-time options available." }
            ].map((item, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ color: "#6b7280", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            Success Stories
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {[
              { name: "Amara T.", role: "Frontend Developer @ Stripe", before: "Career switcher", after: "Landed job in 2 weeks" },
              { name: "Zara M.", role: "UX Designer @ Google", before: "Self-taught designer", after: "Scaled portfolio & got hired" },
              { name: "Nina S.", role: "Data Analyst @ Meta", before: "No tech background", after: "Complete career pivot" }
            ].map((story, i) => (
              <div key={i} style={{
                padding: 32,
                background: "white",
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                border: "1px solid #f3f4f6"
              }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>⭐⭐⭐⭐⭐</div>
                <p style={{ marginBottom: 16, color: "#6b7280", lineHeight: 1.8, fontStyle: "italic" }}>
                  "The bootcamp was intensive but so worth it. I learned practical skills and landed my dream job within weeks of graduating."
                </p>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{story.name}</h3>
                <p style={{ fontSize: 14, color: "#7C3AED", marginBottom: 8 }}>{story.role}</p>
                <p style={{ fontSize: 12, color: "#6b7280" }}>
                  {story.before} → {story.after}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7C3AED, #EC4899)", color: "white" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 20 }}>Ready to Launch Your Tech Career?</h2>
          <p style={{ fontSize: 18, marginBottom: 32, opacity: 0.95 }}>
            Choose your bootcamp and start your transformation today.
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
            Browse Bootcamps →
          </button>
        </div>
      </section>
    </div>
  );
}
