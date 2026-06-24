import { useState } from "react";
import "../styles/Courses.css";
import CourseCard from "../components/CourseCard";

const sampleCourses = [
  {
    id: 1,
    title: "Web Development Bootcamp",
    category: "Development",
    level: "Beginner",
    duration: "12 weeks",
    students: 320,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?w=400&q=80",
    instructor: "Ekemma Rejoice",
  },
  {
    id: 2,
    title: "UI/UX Design Fundamentals",
    category: "Design",
    level: "Intermediate",
    duration: "8 weeks",
    students: 215,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80",
    instructor: "Favour Digwu",
  },
  {
    id: 3,
    title: "Data Science & Analytics",
    category: "Data",
    level: "Intermediate",
    duration: "10 weeks",
    students: 180,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80",
    instructor: "Ekemma Precious",
  },
  {
    id: 4,
    title: "Cybersecurity Essentials",
    category: "Security",
    level: "Beginner",
    duration: "9 weeks",
    students: 142,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&q=80",
    instructor: "Adaeze Nwosu",
  },
  {
    id: 5,
    title: "Ethical Hacking & Penetration Testing",
    category: "Security",
    level: "Advanced",
    duration: "11 weeks",
    students: 98,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80",
    instructor: "Chioma Eze",
  },
  {
    id: 6,
    title: "Product Management Fundamentals",
    category: "Product",
    level: "Beginner",
    duration: "8 weeks",
    students: 203,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=400&q=80",
    instructor: "Ngozi Obi",
  },
  {
    id: 7,
    title: "Agile Product Strategy",
    category: "Product",
    level: "Intermediate",
    duration: "6 weeks",
    students: 157,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400&q=80",
    instructor: "Amara Nkem",
  },
  {
    id: 8,
    title: "Digital Marketing Masterclass",
    category: "Marketing",
    level: "Beginner",
    duration: "7 weeks",
    students: 289,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=400&q=80",
    instructor: "Blessing Okoro",
  },
  {
    id: 9,
    title: "SEO & Content Marketing",
    category: "Marketing",
    level: "Intermediate",
    duration: "5 weeks",
    students: 174,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&q=80",
    instructor: "Ifeoma Chukwu",
  },
  {
    id: 10,
    title: "Social Media & Paid Ads",
    category: "Marketing",
    level: "Intermediate",
    duration: "6 weeks",
    students: 231,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&q=80",
    instructor: "Zara Musa",
  },
  {
    id: 11,
    title: "Python for Data Science",
    category: "Data",
    level: "Beginner",
    duration: "10 weeks",
    students: 265,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&q=80",
    instructor: "Nkechi Alozie",
  },
  {
    id: 12,
    title: "Advanced React & TypeScript",
    category: "Development",
    level: "Advanced",
    duration: "8 weeks",
    students: 119,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=80",
    instructor: "Ekemma Rejoice",
  },
];

const CATEGORIES = ["All", "Development", "Design", "Data", "Security", "Product", "Marketing"];
const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"];

export default function Courses() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLevel, setActiveLevel] = useState("All");
  const [active, setActive] = useState(null);

  const filtered = sampleCourses.filter((c) => {
    const matchesQuery =
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = activeCategory === "All" || c.category === activeCategory;
    const matchesLevel = activeLevel === "All" || c.level === activeLevel;
    return matchesQuery && matchesCategory && matchesLevel;
  });

  return (
    <div className="courses-page">
      <section className="courses-section">
        <div className="container">

          {/* TOP BAR */}
          <div className="courses-topbar">
            <h2 className="courses-heading">Explore Courses</h2>
            <input
              className="courses-search"
              placeholder="Search courses or category…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* FILTER PILLS */}
          <div className="courses-filters">
            <div className="filter-group">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`filter-pill ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="filter-group">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  className={`filter-pill ${activeLevel === lvl ? "active" : ""}`}
                  onClick={() => setActiveLevel(lvl)}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* GRID + PANEL */}
          <div className="courses-layout">

            <div className="courses-grid">
              {filtered.length > 0 ? (
                filtered.map((c) => (
                  <CourseCard key={c.id} {...c} onClick={() => setActive(c)} />
                ))
              ) : (
                <p className="courses-empty">No courses match your search.</p>
              )}
            </div>

            <aside className="course-detail-panel">
              {active ? (
                <div className="panel-content">
                  <img src={active.image} alt={active.title} className="panel-image" />
                  <div className="panel-body">
                    <span className="panel-category">{active.category}</span>
                    <h3 className="panel-title">{active.title}</h3>
                    <p className="panel-meta">{active.level} • {active.duration}</p>
                    <div className="panel-stats">
                      <span>⭐ {active.rating}</span>
                      <span>👥 {active.students} students</span>
                    </div>
                    <div className="panel-instructor">
                      <div className="avatar">{active.instructor.charAt(0)}</div>
                      <span>{active.instructor}</span>
                    </div>
                    <button
                      className="btn-primary btn-full"
                      onClick={() => window.location.href = "/register"}
                    >
                      Enroll / Apply
                    </button>
                  </div>
                </div>
              ) : (
                <div className="panel-empty">
                  <p>👆 Select a course to see details here.</p>
                </div>
              )}
            </aside>

          </div>
        </div>
      </section>
    </div>
  );
}