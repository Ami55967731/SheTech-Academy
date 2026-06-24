import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Hero.css"
import welcomeVideo from "../pages/videos/welcome.mp4";

export default function Hero() {
  const navigate = useNavigate();
  const [showVideoModal, setShowVideoModal] = useState(false);

  return (
    <>
      
      <section className="hero-section">
        <div className="hero-blob hero-blob-left" />
        <div className="hero-blob hero-blob-right" />

        <div className="hero-container">

          {/* LEFT */}
          <div className="hero-left">
            <div className="hero-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Welcome to SheTech Academy
            </div>

            <h1 className="hero-title">
              Break Barriers.
              <br />
              <span className="hero-title-gradient">Build Futures.</span>
            </h1>

            <p className="hero-subtitle">
              Helping women with limited opportunities gain in-demand tech skills, mentorship and real-world opportunities.
            </p>

            <div className="hero-buttons">
              <button className="hero-btn-primary" onClick={() => navigate("/login")}>
                Start Your Journey →
              </button>

              <button className="hero-btn-secondary" onClick={() => setShowVideoModal(true)}>
                <span className="hero-play-icon">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="white">
                    <polygon points="5,3 19,12 5,21" />
                  </svg>
                </span>
                Watch Video
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="hero-image-col">
            <div className="hero-image-glow" />
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=85"
              alt="Women learning tech"
              className="hero-img"
            />
            <svg className="hero-spin-svg" viewBox="0 0 160 160" fill="none">
              <circle cx="80" cy="80" r="70" stroke="#EC4899" strokeWidth="1.5" strokeDasharray="8 6" opacity="0.5" />
              <circle cx="80" cy="80" r="50" stroke="#7C3AED" strokeWidth="1.5" strokeDasharray="6 8" opacity="0.4" />
              <path d="M 80 15 L 88 8 L 80 8 Z" fill="#EC4899" opacity="0.7" />
            </svg>
          </div>

        </div>
      </section>

      {/* VIDEO MODAL */}
      {showVideoModal && (
        <div className="video-modal-overlay" onClick={() => setShowVideoModal(false)}>
          <div className="video-modal-inner" onClick={(e) => e.stopPropagation()}>
            <button className="video-modal-close" onClick={() => setShowVideoModal(false)}>✕</button>
            <video
              className="video-modal-video"
              src={welcomeVideo}
              controls
              autoPlay
            />
          </div>
        </div>
      )}
    </>
  );
}