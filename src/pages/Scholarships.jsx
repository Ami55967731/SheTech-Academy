import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Scholarships() {
  const navigate = useNavigate();

  return (
    <div className="scholarships-page" style={{ paddingTop: 40 }}>
      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7c3aed15 0%, #ec489915 100%)" }}>
        <div className="container">
          <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 20 }}>
            Scholarship Opportunities
          </h1>
          <p style={{ fontSize: 18, color: "#6b7280", maxWidth: 600, marginBottom: 32 }}>
            We believe talent should not be limited by financial barriers. Explore scholarships and financial aid options designed to make quality tech education accessible.
          </p>
          <button className="btn-primary btn-large" onClick={() => navigate('/login')}>
            Apply for Scholarship →
          </button>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 12, textAlign: "center" }}>
            Scholarship Types
          </h2>
          <p style={{ textAlign: "center", color: "#6b7280", marginBottom: 60, maxWidth: 600, margin: "0 auto" }}>
            Choose the scholarship program that fits your needs.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {[
              {
                icon: "🎓",
                title: "Full Tuition Scholarship",
                desc: "100% coverage of course fees for deserving candidates with financial need.",
                features: ["All courses included", "12-month access", "Mentorship included", "Job placement support"]
              },
              {
                icon: "💰",
                title: "Partial Scholarship",
                desc: "50-75% financial assistance for qualified learners.",
                features: ["Flexible coverage", "Bootcamp eligible", "Community access", "Networking events"]
              },
              {
                icon: "👩‍💼",
                title: "Women in Tech Scholarship",
                desc: "Special scholarship for women entering tech fields.",
                features: ["Priority admission", "Mentorship pairing", "Career coaching", "Internship pathway"]
              },
              {
                icon: "🌍",
                title: "Emerging Markets Scholarship",
                desc: "Support for learners from underrepresented countries.",
                features: ["Flexible payment", "Extended timeline", "Local currency support", "Community funds"]
              },
              {
                icon: "🚀",
                title: "Excellence Scholarship",
                desc: "For high-achievers and demonstrated technical aptitude.",
                features: ["Advanced courses", "Special projects", "Leadership training", "Accelerated track"]
              },
              {
                icon: "🤝",
                title: "Community Partnership",
                desc: "Sponsored by partner organizations and companies.",
                features: ["Industry partnerships", "Internship guaranteed", "Job interviews", "Network building"]
              }
            ].map((item, i) => (
              <div key={i} style={{
                padding: 32,
                background: "white",
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                border: "1px solid #f3f4f6"
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ color: "#6b7280", marginBottom: 20, lineHeight: 1.6 }}>{item.desc}</p>
                <ul style={{ paddingLeft: 20, color: "#6b7280" }}>
                  {item.features.map((f, j) => (
                    <li key={j} style={{ marginBottom: 6 }}>✓ {f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 12, textAlign: "center" }}>
            Eligibility Criteria
          </h2>
          <p style={{ textAlign: "center", color: "#6b7280", marginBottom: 60, maxWidth: 600, margin: "0 auto" }}>
            See if you qualify for our scholarship programs.
          </p>

          <div style={{ maxWidth: 700, margin: "0 auto" }}>
            {[
              { title: "Basic Requirements", items: ["Age 18 or above", "Active email address", "Commitment to complete the program", "Passion for learning tech"] },
              { title: "Merit-Based", items: ["Strong academic record", "Relevant projects or portfolio", "Clear career goals", "Professional references"] },
              { title: "Need-Based", items: ["Demonstrate financial need", "From underserved communities", "Limited educational opportunities", "Commitment to give back"] }
            ].map((section, i) => (
              <div key={i} style={{ marginBottom: 40 }}>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16, color: "#7C3AED" }}>{section.title}</h3>
                <ul style={{ paddingLeft: 20, color: "#6b7280" }}>
                  {section.items.map((item, j) => (
                    <li key={j} style={{ marginBottom: 10, lineHeight: 1.6 }}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            Application Process
          </h2>

          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            {[
              { step: 1, title: "Submit Application", desc: "Fill out the scholarship application form with your information and goals." },
              { step: 2, title: "Upload Documents", desc: "Provide academic records, proof of need, and portfolio samples." },
              { step: 3, title: "Interview (if selected)", desc: "Participate in a brief interview with our scholarship committee." },
              { step: 4, title: "Receive Decision", desc: "Get notified of your scholarship status within 2-4 weeks." }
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

      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7C3AED, #EC4899)", color: "white" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 20 }}>Start Your Application Today</h2>
          <p style={{ fontSize: 18, marginBottom: 32, opacity: 0.95 }}>
            Don't let financial barriers hold you back. Apply now and unlock your potential in tech.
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
            Apply Now →
          </button>
        </div>
      </section>
    </div>
  );
}
