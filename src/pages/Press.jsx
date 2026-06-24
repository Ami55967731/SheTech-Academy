import { SiGoogle, SiMeta, SiStripe, SiFigma } from "react-icons/si";
import "../styles/Press.css";

const pressItems = [
  { date: "June 2024",     source: "TechCrunch",       headline: "SheTech Academy Reaches 50K Students, Launches New Cybersecurity Program", excerpt: "EdTech startup SheTech Academy announces a major milestone and expansion into emerging tech fields." },
  { date: "May 2024",      source: "Forbes",            headline: "$2M in Scholarships Awarded to Women in Tech",                            excerpt: "SheTech Academy celebrates a successful scholarship program benefiting underserved communities." },
  { date: "April 2024",    source: "Business Insider",  headline: "How SheTech Academy is Closing the Gender Gap in Tech",                   excerpt: "Feature story on the impact of targeted tech education for women entrepreneurs and professionals." },
  { date: "March 2024",    source: "The Verge",         headline: "SheTech Partners with Google for Mentorship Initiative",                   excerpt: "Major partnership announced to connect students with top tech company professionals." },
  { date: "February 2024", source: "Bloomberg",         headline: "Africa's Leading EdTech Platform Expands to 15 New Markets",              excerpt: "SheTech Academy's rapid growth is reshaping the tech education landscape across emerging markets." },
  { date: "January 2024",  source: "TechRepublic",      headline: "85% Job Placement Rate: Inside SheTech Academy's Success",               excerpt: "A deep dive into how SheTech Academy prepares students for real-world tech careers." },
];

const announcements = [
  { date: "June 15, 2024", title: "SheTech Academy Expands to 50K+ Students",       desc: "Celebrating a major milestone with over 50,000 students trained and thousands now working in tech roles worldwide." },
  { date: "June 1, 2024",  title: "New Full Stack Development Bootcamp Launched",    desc: "Intensive 16-week program combining frontend, backend, and DevOps skills with guaranteed job interviews." },
  { date: "May 20, 2024",  title: "$5M Series A Funding Secured",                   desc: "New funding enables rapid expansion, new course development, and increased scholarship opportunities." },
  { date: "May 10, 2024",  title: "Partnership with Stripe, Google, and Meta",      desc: "Strategic partnerships with leading tech companies to provide mentorship, internships, and job opportunities." },
];

const partners = [
  { name: "Google", Icon: SiGoogle, color: "#4285F4" },
  { name: "Meta",   Icon: SiMeta,   color: "#0082FB" },
  { name: "Stripe", Icon: SiStripe, color: "#635BFF" },
  { name: "Figma",  Icon: SiFigma,  color: "#F24E1E" },
];

export default function Press() {
  return (
    <div className="press-page">

      {/* HERO */}
      <section className="press-hero">
        <div className="press-hero-inner">
          <span className="press-eyebrow">Press &amp; Media</span>
          <h1>News &amp; Coverage</h1>
          <p>Latest announcements, press coverage, and media resources for SheTech Academy.</p>
        </div>
      </section>

      {/* PRESS COVERAGE */}
      <section className="press-section">
        <div className="press-section-inner">
          <h2 className="press-section-title">Recent Press Coverage</h2>
          <p className="press-section-sub">What the world is saying about SheTech Academy.</p>
          <div className="press-coverage-grid">
            {pressItems.map((item, i) => (
              <article key={i} className="press-card">
                <div className="press-card-header">
                  <span className="press-source">{item.source}</span>
                  <span className="press-date">{item.date}</span>
                </div>
                <h3>{item.headline}</h3>
                <p>{item.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ANNOUNCEMENTS */}
      <section className="press-section alt">
        <div className="press-section-inner">
          <h2 className="press-section-title">Key Announcements</h2>
          <p className="press-section-sub">Official updates directly from SheTech Academy.</p>
          <div className="press-announcements">
            {announcements.map((a, i) => (
              <article key={i} className="announcement-card">
                <p className="announcement-date">{a.date}</p>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="press-section">
        <div className="press-section-inner">
          <h2 className="press-section-title">Partnership &amp; Industry Recognition</h2>
          <p className="press-section-sub">Proudly working alongside world-class technology companies.</p>
          <div className="press-partners-grid">
            {partners.map(({ name, Icon, color }) => (
              <div key={name} className="partner-card">
                <Icon size={52} color={color} />
                <p className="partner-name">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEDIA CONTACT */}
      <section className="press-contact">
        <div className="press-contact-inner">
          <div>
            <h2>Media Inquiries</h2>
            <p>For press kits, interviews, and official statements, reach out to our communications team. We aim to respond within one business day.</p>
          </div>
          <div className="press-contact-details">
            <div className="contact-row">
              <span className="contact-label">Email</span>
              <span className="contact-value">shetechacademypress@gmail.com</span>
            </div>
            <hr className="contact-divider" />
            <div className="contact-row">
              <span className="contact-label">Phone</span>
              <span className="contact-value">+234 (0) 9039066330</span>
            </div>
            <hr className="contact-divider" />
            <div className="contact-row">
              <span className="contact-label">Response time</span>
              <span className="contact-value">Within 1 business day</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}