export default function Community() {
  return (
    <div className="community-page" style={{ paddingTop: 40 }}>
      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7c3aed15 0%, #ec489915 100%)" }}>
        <div className="container">
          <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 20 }}>
            Join Our Community
          </h1>
          <p style={{ fontSize: 18, color: "#6b7280", maxWidth: 600, marginBottom: 32 }}>
            Connect with thousands of learners, professionals, and mentors. Share knowledge, get support, and grow together.
          </p>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            What You Can Do in Our Community
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {[
              {
                icon: "💬",
                title: "Share Projects",
                desc: "Showcase your work and get feedback from peers and mentors. Build your portfolio."
              },
              {
                icon: "❓",
                title: "Ask Questions",
                desc: "Get stuck? Ask the community and get help from experienced developers and designers."
              },
              {
                icon: "📚",
                title: "Learn Together",
                desc: "Participate in study groups, coding challenges, and learning sprints."
              },
              {
                icon: "🤝",
                title: "Network",
                desc: "Connect with professionals, potential collaborators, and future colleagues."
              },
              {
                icon: "🏆",
                title: "Join Challenges",
                desc: "Participate in coding challenges and hackathons. Win prizes and recognition."
              },
              {
                icon: "💼",
                title: "Find Opportunities",
                desc: "Discover internship, freelance, and job opportunities posted by community members."
              }
            ].map((feature, i) => (
              <div key={i} style={{
                padding: 32,
                background: "white",
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                border: "1px solid #f3f4f6",
                textAlign: "center"
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{feature.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>{feature.title}</h3>
                <p style={{ color: "#6b7280", lineHeight: 1.6 }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            Community Highlights
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {[
              {
                title: "50K+ Active Members",
                desc: "A global community of learners, mentors, and professionals from 45+ countries."
              },
              {
                title: "10K+ Posts Monthly",
                desc: "Daily discussions, questions answered, and projects shared by community members."
              },
              {
                title: "200+ Monthly Challenges",
                desc: "Coding challenges, design competitions, and learning sprints throughout the month."
              },
              {
                title: "500+ Job Opportunities",
                desc: "Internships, freelance gigs, and full-time positions posted monthly by our partners."
              },
              {
                title: "24/7 Support",
                desc: "Community members and mentors available around the clock to help each other."
              },
              {
                title: "Verified Members",
                desc: "Graduate profile badges and verified skills to build trust in the community."
              }
            ].map((highlight, i) => (
              <div key={i} style={{
                padding: 32,
                background: "white",
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                border: "1px solid #e5e7eb"
              }}>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12, color: "#7C3AED" }}>
                  {highlight.title}
                </h3>
                <p style={{ color: "#6b7280", lineHeight: 1.6 }}>{highlight.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 12, textAlign: "center" }}>
            Community Guidelines
          </h2>
          <p style={{ textAlign: "center", color: "#6b7280", marginBottom: 60, maxWidth: 600, margin: "0 auto" }}>
            We maintain a respectful, inclusive, and supportive community for all members.
          </p>

          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            {[
              {
                title: "Be Respectful",
                desc: "Treat all community members with kindness and respect, regardless of their background or experience level."
              },
              {
                title: "Be Helpful",
                desc: "Share your knowledge and help others. Remember, we were all beginners once."
              },
              {
                title: "No Spam",
                desc: "Keep discussions on-topic. No promotional content, spam, or unsolicited links."
              },
              {
                title: "Give Constructive Feedback",
                desc: "When reviewing others' work, provide constructive criticism and actionable suggestions."
              },
              {
                title: "Celebrate Others",
                desc: "Celebrate wins, milestones, and successes of other community members."
              },
              {
                title: "Report Issues",
                desc: "If you see anything inappropriate, report it to our moderation team immediately."
              }
            ].map((guideline, i) => (
              <div key={i} style={{
                padding: 24,
                marginBottom: 16,
                background: "white",
                borderRadius: 12,
                border: "1px solid #e5e7eb",
                boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
              }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>
                  {i + 1}. {guideline.title}
                </h3>
                <p style={{ color: "#6b7280", lineHeight: 1.6 }}>{guideline.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0", background: "linear-gradient(135deg, #7C3AED15, #EC489915)" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            Featured Community Members
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
            {[
              { name: "Amara T.", role: "Full Stack Developer", contributions: "150+ helpful answers" },
              { name: "Zara M.", role: "UI/UX Designer", contributions: "50+ design reviews" },
              { name: "Nina S.", role: "Data Scientist", contributions: "100+ tutorials shared" },
              { name: "Blessing O.", role: "Community Manager", contributions: "200+ discussions led" },
              { name: "Chioma E.", role: "Mentor", contributions: "500+ people guided" },
              { name: "Grace A.", role: "Content Creator", contributions: "50+ articles published" }
            ].map((member, i) => (
              <div key={i} style={{
                padding: 24,
                background: "white",
                borderRadius: 12,
                textAlign: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                border: "1px solid #e5e7eb"
              }}>
                <div style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #7C3AED, #EC4899)",
                  margin: "0 auto 12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: 32,
                  fontWeight: 700
                }}>
                  {member.name.charAt(0)}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{member.name}</h3>
                <p style={{ fontSize: 14, color: "#7C3AED", marginBottom: 8 }}>{member.role}</p>
                <p style={{ fontSize: 12, color: "#6b7280" }}>⭐ {member.contributions}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7C3AED, #EC4899)", color: "white" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 20 }}>Ready to Join the Community?</h2>
          <p style={{ fontSize: 18, marginBottom: 32, opacity: 0.95 }}>
            Connect with thousands of learners and professionals. Start your community journey today.
          </p>
            <a
              href="/register"
              style={{
                display: "inline-block",
                padding: "12px 32px",
                background: "white",
                color: "#7C3AED",
                border: "none",
                borderRadius: 8,
                fontSize: 16,
                fontWeight: 600,
                cursor: "pointer",
                textDecoration: "none"
              }}
            >
              Join Community →
            </a>
        </div>
      </section>
    </div>
  );
}
