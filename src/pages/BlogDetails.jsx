import { useParams } from "react-router-dom";
import { blogPosts } from "../data/blogPosts";

export default function BlogDetails() {
  const { id } = useParams();

  const post = blogPosts.find((p) => p.id === Number(id));

  if (!post) return <h2>Post not found</h2>;

  return (
    <div className="container" style={{ padding: "80px 0" }}>
      {/* Category badge */}
      <span
        style={{
          background: "#f3f4f6",
          padding: "6px 12px",
          borderRadius: 6,
          fontSize: 14,
        }}
      >
        {post.category}
      </span>

      {/* Title */}
      <h1
        style={{
          marginTop: 20,
          marginBottom: 20,
          fontSize: 42,
        }}
      >
        {post.title}
      </h1>

      {/* Meta info */}
      <p style={{ color: "#6b7280", marginBottom: 40 }}>
        {post.date} • {post.readTime}
      </p>

      {/* Content */}
      <div
        style={{
          lineHeight: 1.8,
          fontSize: 18,
          color: "#374151",
          whiteSpace: "pre-line",
        }}
      >
        {post.content}
      </div>
    </div>
  );
}