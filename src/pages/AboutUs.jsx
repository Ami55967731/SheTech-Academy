import { useNavigate } from "react-router-dom";

export default function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="about-page" style={{ paddingTop: 40 }}>
      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7c3aed15 0%, #ec489915 100%)" }}>
        <div className="container">
          <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 20 }}>
            About SheTech Academy
          </h1>
          <p style={{ fontSize: 18, color: "#6b7280", maxWidth: 600, marginBottom: 32 }}>
            Empowering women and aspiring tech professionals with in-demand digital skills, mentorship, and real-world opportunities.
          </p>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div>
              <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 24 }}>Our Mission</h2>
              <p style={{ fontSize: 18, color: "#6b7280", lineHeight: 1.8, marginBottom: 24 }}>
                At SheTech Academy, we're on a mission to bridge the gender gap in technology. We believe that every person, regardless of background, should have access to quality tech education and the opportunity to build a thriving career in tech.
              </p>
              <p style={{ fontSize: 18, color: "#6b7280", lineHeight: 1.8 }}>
                We provide accessible, industry-relevant training combined with mentorship and real-world opportunities to unlock the potential of aspiring tech professionals worldwide.
              </p>
            </div>
            <div style={{
              background: "linear-gradient(135deg, #7C3AED15, #EC489915)",
              borderRadius: 12,
              padding: 60,
              textAlign: "center"
            }}>
              <div style={{ fontSize: 64 }}>🎯</div>
              <h3 style={{ fontSize: 24, fontWeight: 700, marginTop: 20 }}>Empower • Educate • Excel</h3>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            Our Core Values
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
            {[
              {
                icon: "🌍",
                title: "Inclusivity",
                desc: "We believe in creating opportunities for everyone, regardless of gender, background, or location."
              },
              {
                icon: "💡",
                title: "Innovation",
                desc: "We stay at the forefront of tech education, constantly updating our curriculum and methods."
              },
              {
                icon: "🤝",
                title: "Community",
                desc: "We build a supportive network where learners help each other and grow together."
              },
              {
                icon: "📈",
                title: "Excellence",
                desc: "We're committed to delivering high-quality education and measurable outcomes."
              },
              {
                icon: "🔄",
                title: "Accessibility",
                desc: "We make learning affordable, flexible, and available to everyone worldwide."
              },
              {
                icon: "⭐",
                title: "Empowerment",
                desc: "We empower individuals to take control of their careers and futures."
              }
            ].map((value, i) => (
              <div key={i} style={{
                padding: 32,
                background: "white",
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                border: "1px solid #e5e7eb"
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{value.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>{value.title}</h3>
                <p style={{ color: "#6b7280", lineHeight: 1.6 }}>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            By The Numbers
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40 }}>
            {[
              { number: "50K+", label: "Students Trained" },
              { number: "120+", label: "Expert Mentors" },
              { number: "25+", label: "Courses Offered" },
              { number: "45+", label: "Countries Reached" },
              { number: "85%", label: "Job Placement Rate" },
              { number: "$2M+", label: "Scholarships Awarded" }
            ].map((stat, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{
                  fontSize: 48,
                  fontWeight: 700,
                  background: "linear-gradient(90deg, #7C3AED, #EC4899)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                }}>
                  {stat.number}
                </div>
                <p style={{ fontSize: 16, color: "#6b7280", marginTop: 12 }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            Our Impact
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {[
              {
                title: "Career Transformation",
                desc: "Students transition from no tech background to landing roles at top companies like Google, Meta, and Stripe."
              },
              {
                title: "Economic Empowerment",
                desc: "Graduates earn 3-5x higher salaries compared to non-technical roles in their regions."
              },
              {
                title: "Global Community",
                desc: "We've built a supportive community spanning 45+ countries, fostering collaboration and opportunities."
              },
              {
                title: "Representation",
                desc: "We're increasing women's representation in tech, creating role models for the next generation."
              },
              {
                title: "Accessibility",
                desc: "Through scholarships, we've made quality tech education accessible to thousands from underserved communities."
              },
              {
                title: "Innovation",
                desc: "Our graduates are building the next generation of tech products and solutions."
              }
            ].map((impact, i) => (
              <div key={i} style={{
                padding: 32,
                background: "white",
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                border: "1px solid #e5e7eb"
              }}>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>{impact.title}</h3>
                <p style={{ color: "#6b7280", lineHeight: 1.6 }}>{impact.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7C3AED, #EC4899)", color: "white" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 20 }}>Join Our Mission</h2>
          <p style={{ fontSize: 18, marginBottom: 32, opacity: 0.95 }}>
            Be part of a global movement empowering the next generation of tech professionals.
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
            Start Learning Today →
          </button>
        </div>
      </section>
    </div>
  );
}
