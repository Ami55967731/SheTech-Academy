const features = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Quality Education",
    desc: "Industry-relevant courses taught by experts.",
    color: "purple",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Mentorship",
    desc: "Connect with experienced mentors.",
    color: "pink",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "Career Support",
    desc: "Get help with jobs, internships and opportunities.",
    color: "purple",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: "Community",
    desc: "Join a community of women who support each other.",
    color: "pink",
  },
];
import "../styles/features.css";
export default function Features() {
  return (
    <>
     

      <section id="community" className="features-section">
        <div className="features-container">
          <div className="features-inner">

            {/* LEFT */}
            <div className="features-left">
              <span className="features-badge">Why SheTech Academy?</span>
              <h2 className="features-heading">
                We empower women to thrive{" "}
                <span className="features-heading-gradient">in tech</span>
              </h2>
              <div className="features-underline">
                <svg viewBox="0 0 160 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
                  <path d="M4 8 C40 2, 120 2, 156 8" stroke="url(#uGrad)" strokeWidth="3" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="uGrad" x1="0" y1="0" x2="160" y2="0">
                      <stop offset="0%" stopColor="#EC4899" />
                      <stop offset="100%" stopColor="#7C3AED" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* RIGHT */}
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className={`feature-icon ${feature.color}`}>
                    {feature.icon}
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-desc">{feature.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
    </>
  );
}