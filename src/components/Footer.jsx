import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaGithub } from "react-icons/fa";
import "../styles/footer.css";

export default function Footer() {
  const navigate = useNavigate();

  const socialLinks = {
    Twitter: "https://twitter.com/Ree55967731",
    Instagram: "https://instagram.com/ekemzy4",
    LinkedIn: "https://linkedin.com/in/rejoice-ekemma-54bab7403",
    YouTube: "https://youtube.com/@rejoiceekemma7079",
    GitHub: "https://www.linkedin.com/in/rejoice-ekemma-54bab7403",
  };

  const socialIcons = {
    Twitter: <FaTwitter />,
    Instagram: <FaInstagram />,
    LinkedIn: <FaLinkedin />,
    YouTube: <FaYoutube />,
    GitHub: <FaGithub />,
  };

  const [email, setEmail] = useState(""); //*stores email input
  const [subscribeMessage, setSubscribeMessage] = useState("");

  const linkRoutes = {
    "All Courses": "/courses",
    Mentorship: "/mentorship",
    Scholarships: "/scholarships",
    Bootcamps: "/bootcamps",
    "About Us": "/about",
    Careers: "/careers",
    Blog: "/blog",
    Press: "/press",
    "Help Center": "/help",
    Contact: "/contact",
    Community: "/community",
    "Privacy Policy": "/privacy",
  };
//* function handling clicking of footer link
  const handleFooterNavigation = (route) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => navigate(route), 300);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setSubscribeMessage("Please enter a valid email address.");
      setTimeout(() => setSubscribeMessage(""), 3000);
      return;
    }
    setSubscribeMessage("Successfully subscribed! Check your email for updates.");
    setEmail("");
    setTimeout(() => setSubscribeMessage(""), 4000);
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span>SheTech Academy</span>
          </div>
          <p>Empowering women. Building futures.</p>

          <div className="footer-socials">
            {Object.keys(socialLinks).map((s) => (
              <a key={s} href={socialLinks[s]} target="_blank" rel="noopener noreferrer">
                {socialIcons[s]}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        {[
          { heading: "Learn", links: ["All Courses", "Mentorship", "Scholarships", "Bootcamps"] },
          { heading: "Company", links: ["About Us", "Careers", "Blog", "Press"] },
          { heading: "Support", links: ["Help Center", "Contact", "Community", "Privacy Policy"] },
        ].map((col) => (
          <div key={col.heading} className="footer-column">
            <h4>{col.heading}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link}>
                <button onClick={() => handleFooterNavigation(linkRoutes[link])}> 
                    {link}
                  </button> 
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Subscribe */}
        <div className="footer-subscribe">
          <h4>Stay Updated</h4>
          <p>Get the latest courses and opportunities.</p>

          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button onClick={handleSubscribe}>Subscribe</button>

          {subscribeMessage && <p className="message">{subscribeMessage}</p>}
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} SheTech Academy. All rights reserved.</p>
        <p>Made with care for women in tech</p>
      </div>
    </footer>
  );
}