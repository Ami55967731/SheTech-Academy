import { useState } from "react";
import { useNavigate } from "react-router-dom";

function EyeIcon({ open }) {
  return open ? (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

const passwordFieldStyles = `
  .password-wrapper {
    position: relative;
    display: flex;
    align-items: center;
  }

  .password-wrapper input {
    width: 100%;
    padding-right: 2.75rem !important;
    box-sizing: border-box;
  }

  .eye-btn {
    position: absolute;
    right: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
    color: #9ca3af;
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
    transition: color 0.15s ease;
    z-index: 1;
  }

  .eye-btn:hover {
    color: #4b5563;
  }

  .eye-btn:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
    border-radius: 4px;
  }
`;

function PasswordInput({ name, value, onChange, placeholder, show, onToggle }) {
  return (
    <div className="password-wrapper">
      <input
        name={name}
        type={show ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
      />
      <button
        type="button"
        className="eye-btn"
        onClick={onToggle}
        aria-label={show ? "Hide password" : "Show password"}
        tabIndex={0}
      >
        <EyeIcon open={show} />
      </button>
    </div>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("existing");
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [form, setForm] = useState({
    identifier: "",
    password: "",
    email: "",
    newPassword: "",
  });

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "existing") {
      if (!form.identifier || !form.password)
        return alert("Please enter your username/email and password.");

      localStorage.setItem(
        "shetech_user",
        JSON.stringify({
          name: form.identifier,
          email: form.identifier,
          avatar: "https://i.pravatar.cc/150?d=avataaars",
        })
      );

      navigate("/dashboard");
    } else {
      if (!form.email || !form.newPassword)
        return alert("Please enter your email and create a password.");

      if (form.newPassword.length < 8)
        return alert("Password must be at least 8 characters.");

      navigate("/register", {
        state: { email: form.email, autoName: form.identifier },
      });
    }
  };

  return (
    <>
      <style>{passwordFieldStyles}</style>

      <div className="auth-page">
        <section className="auth-section">

          <div className="auth-header">
            <span className="auth-badge">Account</span>

            <h1 className="auth-title">
              Sign in or create your{" "}
              <span className="auth-gradient">SheTech account</span>
            </h1>
          </div>

          <div className="auth-container">
            <div className="auth-card">

              {/* TOGGLE */}
              <div className="auth-toggle">
                <button
                  type="button"
                  className={`toggle-btn ${mode === "existing" ? "active" : ""}`}
                  onClick={() => setMode("existing")}
                >
                  Existing User
                </button>

                <button
                  type="button"
                  className={`toggle-btn ${mode === "new" ? "active" : ""}`}
                  onClick={() => setMode("new")}
                >
                  New User
                </button>
              </div>

              {/* FORM */}
              <form className="auth-form" onSubmit={handleSubmit}>

                {mode === "existing" ? (
                  <>
                    <label className="field">
                      <span>Username or Email</span>
                      <input
                        name="identifier"
                        value={form.identifier}
                        onChange={handleChange}
                        placeholder="Enter username or email"
                        required
                      />
                    </label>

                    <label className="field">
                      <span>Password</span>
                      <PasswordInput
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        show={showPassword}
                        onToggle={() => setShowPassword((v) => !v)}
                      />
                    </label>
                  </>
                ) : (
                  <>
                    <label className="field">
                      <span>Full Name</span>
                      <input
                        name="identifier"
                        value={form.identifier}
                        onChange={handleChange}
                        placeholder="Rejoice Ekemma"
                        required
                      />
                    </label>

                    <label className="field">
                      <span>Email Address</span>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                      />
                    </label>

                    <label className="field">
                      <span>Create Password</span>
                      <PasswordInput
                        name="newPassword"
                        value={form.newPassword}
                        onChange={handleChange}
                        placeholder="Minimum 8 characters"
                        show={showNewPassword}
                        onToggle={() => setShowNewPassword((v) => !v)}
                      />
                    </label>
                  </>
                )}

                <div className="auth-buttons">
                  <button className="btn-primary" type="submit">
                    Continue
                  </button>

                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => navigate(-1)}
                  >
                    Cancel
                  </button>
                </div>
              </form>

            </div>
          </div>
        </section>
      </div>
    </>
  );
}