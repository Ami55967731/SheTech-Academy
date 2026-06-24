import { useState } from "react";

// ============================================================
//  YOUR SOCIAL LINKS — paste your handles/URLs here
// ============================================================
const SOCIAL_LINKS = {
  Twitter:  "https://twitter.com/Ree55967731",
  LinkedIn:  "https://linkedin.com/in/rejoice-ekemma-54bab7403",
  Instagram: "https://instagram.com/ekemzy4",
  Facebook:  "https://facebook.com/ekemzy4",
};
// ============================================================

const SOCIAL_ICONS = {
  Twitter: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  LinkedIn: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  Instagram: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  ),
  Facebook: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
};

const SOCIAL_COLORS = {
  Twitter:   { bg: "#e7f0fd", color: "#1d9bf0", hover: "#1d9bf0" },
  LinkedIn:  { bg: "#e8f0fe", color: "#0a66c2", hover: "#0a66c2" },
  Instagram: { bg: "#fce4ec", color: "#e1306c", hover: "#e1306c" },
  Facebook:  { bg: "#e8f0fe", color: "#1877f2", hover: "#1877f2" },
};

function SocialButton({ platform }) {
  const [hovered, setHovered] = useState(false);
  const { bg, color } = SOCIAL_COLORS[platform];
  const url = SOCIAL_LINKS[platform];

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={platform}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "9px 16px",
        background: hovered ? color : bg,
        color: hovered ? "#fff" : color,
        borderRadius: 8,
        textDecoration: "none",
        fontSize: 13,
        fontWeight: 600,
        transition: "all 0.18s ease",
        border: `1.5px solid ${hovered ? color : "transparent"}`,
        userSelect: "none",
      }}
    >
      {SOCIAL_ICONS[platform]}
      {platform}
    </a>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for reaching out! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="contact-page" style={{ paddingTop: 40 }}>
      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7c3aed15 0%, #ec489915 100%)" }}>
        <div className="container">
          <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 20 }}>
            Get in Touch
          </h1>
          <p style={{ fontSize: 18, color: "#6b7280", maxWidth: 600 }}>
            Have questions or feedback? We'd love to hear from you. Reach out anytime.
          </p>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>

            {/* Contact Form */}
            <div>
              <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 32 }}>Send us a Message</h2>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: "block", marginBottom: 8, fontWeight: 500, color: "#111827" }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    style={{ width: "100%", padding: "12px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 14 }}
                  />
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: "block", marginBottom: 8, fontWeight: 500, color: "#111827" }}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    style={{ width: "100%", padding: "12px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 14 }}
                  />
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: "block", marginBottom: 8, fontWeight: 500, color: "#111827" }}>
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    required
                    style={{ width: "100%", padding: "12px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 14 }}
                  />
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: "block", marginBottom: 8, fontWeight: 500, color: "#111827" }}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here..."
                    required
                    rows="6"
                    style={{ width: "100%", padding: "12px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 14, fontFamily: "inherit" }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: "100%" }}>
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 32 }}>Contact Information</h2>

              <div style={{ marginBottom: 40 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 24 }}>📧</span> Email
                </h3>
                <p style={{ color: "#6b7280" }}>supportshetechacademy@gmail.com</p>
                <p style={{ color: "#6b7280" }}>partnershipsshetechacademy@gmail.com</p>
                <p style={{ color: "#6b7280" }}>careersshetechacademy@gmail.com</p>
              </div>

              <div style={{ marginBottom: 40 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 24 }}>📞</span> Phone
                </h3>
                <p style={{ color: "#6b7280" }}>+234 (0) 7055967731</p>
                <p style={{ fontSize: 12, color: "#9ca3af" }}>Mon–Fri, 9AM–6PM GMT</p>
              </div>

              <div style={{ marginBottom: 40 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12, display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 24 }}>📍</span> Office
                </h3>
                <p style={{ color: "#6b7280" }}>
                  SheTech Academy<br />
                  Abuja, Nigeria<br />
                  Also operating remotely worldwide
                </p>
              </div>

              {/* ── Social Media ── */}
              <div style={{ marginBottom: 40 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 24 }}>🌐</span> Social Media
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {Object.keys(SOCIAL_LINKS).map((platform) => (
                    <SocialButton key={platform} platform={platform} />
                  ))}
                </div>
                <p style={{ marginTop: 12, fontSize: 12, color: "#9ca3af" }}>
                  Click any icon to visit our page directly.
                </p>
              </div>

              <div style={{
                padding: 24,
                background: "linear-gradient(135deg, #7C3AED15, #EC489915)",
                borderRadius: 12,
                border: "1px solid #e5e7eb"
              }}>
                <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.6 }}>
                  <strong>Response Time:</strong> We typically respond to inquiries within 24–48 hours during business days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            Why Reach Out?
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
            {[
              { icon: "❓", title: "Questions?", desc: "Ask anything about our courses, mentorship, or scholarships." },
              { icon: "💼", title: "Partnerships", desc: "Interested in partnering with SheTech Academy?" },
              { icon: "💡", title: "Feedback", desc: "We'd love to hear your suggestions and feedback." },
              { icon: "🆘", title: "Technical Issues", desc: "Having trouble? Our support team is here to help." }
            ].map((reason, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>{reason.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{reason.title}</h3>
                <p style={{ color: "#6b7280", fontSize: 14 }}>{reason.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}