import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HelpCenter() {
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="help-center-page" style={{ paddingTop: 40 }}>
      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7c3aed15 0%, #ec489915 100%)" }}>
        <div className="container">
          <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 20 }}>
            Help Center
          </h1>
          <p style={{ fontSize: 18, color: "#6b7280", maxWidth: 600, marginBottom: 32 }}>
            Find answers to common questions and get support whenever you need it.
          </p>
          <input 
            type="text" 
            placeholder="Search for help..." 
            style={{
              padding: "12px 16px",
              borderRadius: 8,
              border: "1px solid #e5e7eb",
              width: "100%",
              maxWidth: 400,
              fontSize: 14
            }}
          />
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            Frequently Asked Questions
          </h2>

          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            {[
              {
                category: "Getting Started",
                faqs: [
                  {
                    q: "How do I enroll in a course?",
                    a: "Simply sign up on our platform, browse available courses, and click 'Enroll Now'. You'll be taken to payment or scholarship application based on your selection."
                  },
                  {
                    q: "Do I need prior experience to start?",
                    a: "No! We offer beginner-friendly courses. Our curriculum is designed for people with no prior tech experience."
                  },
                  {
                    q: "Can I access courses on mobile?",
                    a: "Yes, our platform is fully responsive. You can learn on your phone, tablet, or computer."
                  }
                ]
              },
              {
                category: "Payments & Subscriptions",
                faqs: [
                  {
                    q: "What payment methods do you accept?",
                    a: "We accept credit cards, debit cards, and local payment methods based on your country. You can also apply for scholarships."
                  },
                  {
                    q: "Is there a refund policy?",
                    a: "Yes, we offer a 7-day money-back guarantee if you're not satisfied with your purchase."
                  },
                  {
                    q: "How long do I have access to courses?",
                    a: "You have lifetime access to course materials after enrollment. This includes all future updates."
                  }
                ]
              },
              {
                category: "Technical Support",
                faqs: [
                  {
                    q: "I'm having trouble logging in. What should I do?",
                    a: "Try resetting your password using the 'Forgot Password' link. If the issue persists, contact our support team."
                  },
                  {
                    q: "Videos won't load. How can I fix this?",
                    a: "Check your internet connection, clear your browser cache, and try a different browser. Contact support if the issue continues."
                  },
                  {
                    q: "Are there system requirements?",
                    a: "You'll need a modern browser (Chrome, Firefox, Safari, Edge) and a stable internet connection."
                  }
                ]
              },
              {
                category: "Mentorship",
                faqs: [
                  {
                    q: "How do I book a mentorship session?",
                    a: "Go to the Mentors section, select a mentor, check their availability, and book a session. You'll receive a calendar invite."
                  },
                  {
                    q: "Can I reschedule a session?",
                    a: "Yes, you can reschedule up to 24 hours before the session without penalty."
                  },
                  {
                    q: "What if my mentor is unavailable?",
                    a: "You can request a session with another mentor or reschedule. We'll work to find you another option quickly."
                  }
                ]
              },
              {
                category: "Certificates",
                faqs: [
                  {
                    q: "Do I get a certificate after completing a course?",
                    a: "Yes, you receive a completion certificate for every course or bootcamp you finish. It's shareable and recognizable by employers."
                  },
                  {
                    q: "Can employers verify my certificate?",
                    a: "Yes, all certificates are verifiable online using a unique certificate ID."
                  }
                ]
              }
            ].map((section, i) => (
              <div key={i} style={{ marginBottom: 40 }}>
                <h3 style={{ fontSize: 20, fontWeight: 600, color: "#7C3AED", marginBottom: 20 }}>
                  {section.category}
                </h3>
                <div>
                  {section.faqs.map((faq, j) => (
                    <div 
                      key={j}
                      style={{
                        marginBottom: 12,
                        border: "1px solid #e5e7eb",
                        borderRadius: 8,
                        overflow: "hidden"
                      }}
                    >
                      <button
                        onClick={() => setExpandedFAQ(expandedFAQ === `${i}-${j}` ? null : `${i}-${j}`)}
                        style={{
                          width: "100%",
                          padding: "16px",
                          background: expandedFAQ === `${i}-${j}` ? "#f0f0f8" : "white",
                          border: "none",
                          textAlign: "left",
                          cursor: "pointer",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center"
                        }}
                      >
                        <span style={{ fontWeight: 600, color: "#111827" }}>{faq.q}</span>
                        <span style={{ color: "#7C3AED", fontSize: 20 }}>
                          {expandedFAQ === `${i}-${j}` ? "−" : "+"}
                        </span>
                      </button>
                      {expandedFAQ === `${i}-${j}` && (
                        <div style={{
                          padding: "16px",
                          background: "white",
                          borderTop: "1px solid #e5e7eb",
                          color: "#6b7280",
                          lineHeight: 1.6
                        }}>
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div className="container">
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 60, textAlign: "center" }}>
            Still Need Help?
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
            {[
              {
                icon: "💬",
                title: "Live Chat",
                desc: "Chat with our support team in real-time. Available 24/7."
              },
              {
                icon: "📧",
                title: "Email Support",
                desc: "Send us an email and we'll respond within 24-48 hours."
              },
              {
                icon: "📞",
                title: "Phone Support",
                desc: "Call us directly for urgent issues. Available Mon-Fri, 9AM-6PM GMT."
              },
              {
                icon: "🤝",
                title: "Community Forum",
                desc: "Ask questions and get help from other learners in our community."
              }
            ].map((support, i) => (
              <div key={i} style={{
                padding: 32,
                background: "white",
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                border: "1px solid #e5e7eb",
                textAlign: "center"
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{support.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{support.title}</h3>
                <p style={{ color: "#6b7280", marginBottom: 16, lineHeight: 1.6 }}>{support.desc}</p>
                <button className="btn-outline" style={{ width: "100%" }} onClick={() => {
                  if (support.title === "Live Chat") {
                    navigate('/chat');
                    return;
                  }
                  if (support.title === "Email Support") {
                    window.location.href = 'mailto:ekemmarejoice@gmail.com';
                    return;
                  }
                  if (support.title === "Phone Support") {
                    window.location.href = 'tel:+2349039066330';
                    return;
                  }
                  if (support.title === "Community Forum") {
                    navigate('/register');
                    return;
                  }
                }}>Contact</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
