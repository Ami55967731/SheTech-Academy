import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { blogPosts } from "../data/blogPosts";

export default function Blog() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  return (
    <div className="blog-page" style={{ paddingTop: 40 }}>
      <section style={{ padding: "60px 0", background: "linear-gradient(135deg, #7c3aed15 0%, #ec489915 100%)" }}>
        <div className="container">
          <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 20 }}>
            SheTech Academy Blog
          </h1>
          <p style={{ fontSize: 18, color: "#6b7280", maxWidth: 600, marginBottom: 32 }}>
            Stay updated with the latest in tech education, career tips, tutorials, and success stories.
          </p>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
         <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: 32
  }}
>
  {blogPosts.map((post) => (
    <article
      key={post.id}
      style={{
        padding: 32,
        background: "white",
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        border: "1px solid #f3f4f6",
        cursor: "pointer",
        transition: "transform 0.3s ease",
        display: "flex",
        flexDirection: "column"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "start",
          marginBottom: 12
        }}
      >
        <span
          style={{
            fontSize: 12,
            background: "#f0f0f8",
            color: "#7C3AED",
            padding: "4px 12px",
            borderRadius: 6,
            fontWeight: 600
          }}
        >
          {post.category}
        </span>

        <span style={{ fontSize: 12, color: "#9ca3af" }}>
          {post.date}
        </span>
      </div>

      <h3
        style={{
          fontSize: 20,
          fontWeight: 600,
          marginBottom: 12,
          color: "#111827"
        }}
      >
        {post.title}
      </h3>

      <p
        style={{
          color: "#6b7280",
          lineHeight: 1.6,
          marginBottom: 16,
          flex: 1
        }}
      >
        {post.excerpt}
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: 16,
          borderTop: "1px solid #e5e7eb"
        }}
      >
        <span style={{ fontSize: 12, color: "#9ca3af" }}>
          {post.readTime}
        </span>

        <button
          className="btn-outline"
          onClick={() => navigate(`/blog/${post.id}`)}
        >
          Read More →
        </button>
      </div>
    </article>
  ))}
</div>
        </div>
      </section>

      <section style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 20 }}>
            Subscribe to Our Newsletter
          </h2>
          <p style={{ fontSize: 18, color: "#6b7280", marginBottom: 32, maxWidth: 500, margin: "0 auto 32px" }}>
            Get weekly tips, tutorials, and career advice delivered to your inbox.
          </p>
          <div style={{ maxWidth: 700, margin: "0 auto" }}>
  <div style={{ display: "flex", gap: 12 }}>
  <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  style={{
    flex: 1,
    minWidth: "300px",
    padding: "12px 16px",
    border: "3px solid #e5e7eb",
    borderRadius: 8,
    fontSize: 14
  }}
/>

    <button
  className="btn-primary"
  onClick={() => {
    if (!email.trim()) {
      setMessage("Please enter an email address.");
      return;
    }

    setMessage("Thanks for subscribing to our newsletter!");
    setEmail("");
  }}
>
  Subscribe
</button>
  </div>

  {message && (
    <p
      style={{
        color: "green",
        marginTop: "12px",
        fontWeight: "600"
      }}
    >
      {message}
    </p>
  )}
</div>
        </div>
      </section>
    </div>
  );
}
