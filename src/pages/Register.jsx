import { useState } from "react";
import { useNavigate } from "react-router-dom";

const courseOptions = [
  "Web Development Bootcamp",
  "UI/UX Design Fundamentals",
  "Data Science & Analytics",
  "Product Management",
  "Digital Marketing",
  "Cybersecurity",
];

const countryOptions = [
  "Nigeria",
  "Kenya",
  "South Africa",
  "Ghana",
  "United States",
  "United Kingdom",
  "Canada",
  "Other",
];

const occupationOptions = [
  "Student",
  "Early Career",
  "Working Professional",
  "Career Switch",
  "Other",
];

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    country: "Nigeria",
    courseType: courseOptions[0],
    occupation: occupationOptions[0],
    university: "",
    privacyAccepted: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.privacyAccepted) {
      alert("Please accept the privacy policy.");
      return;
    }

    localStorage.setItem(
      "shetech_user",
      JSON.stringify({
        name: form.fullName,
        email: form.email,
      })
    );

    navigate("/success");
  };

  return (
    <div className="register-page">
      <div className="register-layout">

        {/* LEFT SIDE FORM */}
        <div className="register-left">
          <div className="register-header">
            <span className="badge">Register Now</span>

            <h1 className="title">
              Start your <span className="gradient">tech journey</span>
            </h1>

            <p className="subtitle">
              Complete your registration and get matched with the best learning path.
            </p>
          </div>

          <form className="form" onSubmit={handleSubmit}>
            <input
              name="fullName"
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
              className="input"
              required
            />

            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="input"
              required
            />

            <input
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className="input"
              required
            />

            <select name="country" value={form.country} onChange={handleChange} className="input">
              {countryOptions.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>

            <select name="courseType" value={form.courseType} onChange={handleChange} className="input">
              {courseOptions.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>

            <select name="occupation" value={form.occupation} onChange={handleChange} className="input">
              {occupationOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>

            <input
              name="university"
              placeholder="University (optional)"
              value={form.university}
              onChange={handleChange}
              className="input"
            />

            <label className="checkbox">
              <input
                type="checkbox"
                name="privacyAccepted"
                checked={form.privacyAccepted}
                onChange={handleChange}
              />
              I agree to the privacy policy
            </label>

            <button className="btn-primary" type="submit">
              Submit Registration
            </button>
          </form>
        </div>

        {/* RIGHT SIDE PANEL */}
        <div className="register-right">
          <div className="glass-card">
            <h2>Why join SheTech?</h2>

            <ul>
              <li>✔ 60+ industry courses</li>
              <li>✔ 1-on-1 mentorship</li>
              <li>✔ Job placement support</li>
              <li>✔ Global tech community</li>
            </ul>

            <div className="stat">
              <h3>2,500+</h3>
              <p>Women already learning</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}