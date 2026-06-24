import { useNavigate } from "react-router-dom";
import {
  Navbar,
  Hero,
  Stats,
  Features,
  CourseCard,
  Mentors,
  SuccessStories,
  CTA,
  Footer,
  Chatbot,

} from "../components";

const courses = [
  {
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
    title: "Data Science & Analytics",
    category: "Data",
    level: "Intermediate",
    duration: "10 weeks",
    students: 180,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80",
    instructor: "Ekemms Precious",
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page" id="home">
      <Navbar />
      <Hero />
      <Stats />

      {/* COURSES SECTION */}
      <section className="courses-section" id="courses">
        <div className="container">
          <div className="section-header">
            <span className="badge">Our Courses</span>

            <h2>
              Learn skills that <span className="gradient-text">matter</span>
            </h2>

            <p>
              Industry-relevant courses taught by expert practitioners.
            </p>
          </div>

          <div className="courses-grid">
            {courses.map((course, index) => (
              <CourseCard key={index} {...course} />
            ))}
          </div>

          <div className="center-btn">
            <button
              onClick={() => navigate("/courses")}
              className="outline-btn"
            >
              View All 60+ Courses
            </button>
          </div>
        </div>
      </section>

      <Mentors />
      <Features />
      <SuccessStories />
      <CTA />
      

      <div id="about">
        <Footer />
      </div>

      <Chatbot />
    </div>
  );
}