import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useState(() => {
    const saved = localStorage.getItem("shetech_theme_dark");
    if (saved === "true") {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const navigate = useNavigate();

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Courses", id: "courses" },
    { label: "Mentors", id: "mentors" },
    { label: "Community", id: "community" },
    { label: "About Us", id: "about" },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleNavClick = (id) => {
    if (id === "about") return navigate("/about");
    if (id === "community") return navigate("/community");
    if (id === "courses") return navigate("/courses");
    if (id === "mentors") return navigate("/mentorship");

    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => scrollToSection(id), 150);
      return;
    }
    scrollToSection(id);
  };

  return (
    <>
    

      <nav className="navbar">
        <div className="navbar-container">

          {/* Logo */}
          <a href="/" className="navbar-logo">
            <div className="navbar-logo-icon">
              <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="16" fill="url(#logoGrad)" />
                <path
                  d="M16 8 C12 8 9 11 9 15 C9 19 12 22 16 22 C20 22 23 19 23 15"
                  stroke="white"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
                <circle cx="19" cy="10" r="3" fill="white" opacity="0.9" />
                <defs>
                  <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="navbar-logo-text">
              <span className="brand-she">SheTech</span>
              <span className="brand-tech">Academy</span>
              <span className="brand-tagline">Empowering women. Building futures.</span>
            </div>
          </a>

          {/* Desktop nav links — outlined rectangular style */}
          <ul className="nav-links">
            {navLinks.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => handleNavClick(item.id)}>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop action buttons */}
          <div className="nav-actions">
            <button className="nav-login-btn" onClick={() => navigate("/login")}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Log in
            </button>
            <button className="nav-get-started-btn" onClick={() => navigate("/login")}>
              Get Started
            </button>
            <button
              className="theme-toggle"
              title="Toggle theme"
              onClick={() => {
                const next = document.documentElement.classList.toggle("dark");
                localStorage.setItem("shetech_theme_dark", String(next));
              }}
            >
              🌗
            </button>
          </div>

          {/* Mobile hamburger */}
          <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="mobile-menu">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => { handleNavClick(item.id); setMenuOpen(false); }}
              >
                {item.label}
              </button>
            ))}
            <div className="mobile-menu-actions">
              <button className="nav-login-btn" onClick={() => { navigate("/login"); setMenuOpen(false); }}>
                Log in
              </button>
              <button className="nav-get-started-btn" onClick={() => { navigate("/login"); setMenuOpen(false); }}>
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}