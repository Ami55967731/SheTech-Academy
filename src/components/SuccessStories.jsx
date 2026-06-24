import { useState } from "react";

const stories = [
  {
    name: "Precious Ekemma",
    location: "Lagos, Nigeria",
    course: "Web Development Bootcamp",
    duration: "12 weeks",
    outcome: "Junior Frontend Developer @ Paystack",
    quote:
      "Before SheTech, I had no technical background whatsoever. Now I build products used by real people. The mentors taught me to code and taught me to believe I belong in tech.",
    rating: 5,
    image: "/images/students/Precious.jpeg",
    category: "Development",
  },
  {
    name: "Angel Ojechi",
    location: "Abuja, Nigeria",
    course: "UI/UX Design Fundamentals",
    duration: "8 weeks",
    outcome: "Freelance Designer earning 400k/month",
    quote:
      "I used to think design was only for people who studied art. SheTech showed me it is about problem-solving, which I am great at. Within 3 months of graduating I was fully booked with clients.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=300&q=80",
    category: "Design",
  },
  {
    name: "Favour Ochuba",
    location: "Accra, Ghana",
    course: "Data Science & Analytics",
    duration: "10 weeks",
    outcome: "Data Analyst @ MTN Ghana",
    quote:
      "The curriculum was incredibly practical. We worked on real datasets from African businesses, not just textbook examples. My manager now asks for my opinion in strategy meetings because of the skills I gained.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=300&q=80",
    category: "Data",
  },
  {
    name: "Ebube Ekemma",
    location: "Imo, Nigeria",
    course: "Product Management",
    duration: "6 weeks",
    outcome: "Associate PM @ Flutterwave",
    quote:
      "I was a customer support rep who always had product ideas but no way to express them. This course gave me the language, frameworks, and confidence to transition into PM. Life-changing does not even cover it.",
    rating: 5,
    image: "/images/students/Ebube.jpeg",
    category: "Product",
  },
  {
    name: "Magdelen Egomo",
    location: "Kano, Nigeria",
    course: "Web Development Bootcamp",
    duration: "12 weeks",
    outcome: "Co-founder of a EdTech startup",
    quote:
      "I joined as a housewife with a big dream and left as a developer with the skills to build it. My startup just raised its first round. I owe so much to this community.",
    rating: 5,
    image: "/images/students/Magdelen.jpeg",
    category: "Development",
  },
  {
    name: "Favour Digwu",
    location: "Kumasi, Ghana",
    course: "UI/UX Design Fundamentals",
    duration: "8 weeks",
    outcome: "UX Designer @ Andela",
    quote:
      "The project-based learning was incredible. By week 4, I already had portfolio pieces I was proud of. The mentorship sessions with real designers helped me understand what companies actually look for.",
    rating: 5,
    image: "/images/students/Favour.jpeg",
    category: "Design",
  },
];

function StoryCard({ story }) {
  const [expanded, setExpanded] = useState(false);

  const categoryColor =
    {
      Development: "#7C3AED",
      Design: "#EC4899",
      Data: "#0EA5E9",
      Product: "#10B981",
    }[story.category] || "#7C3AED";

  const shortQuote =
    story.quote.length > 120
      ? `${story.quote.slice(0, 120)}...`
      : story.quote;

  return (
    <article className="story-card">
      <div className="story-header">
        <img src={story.image} alt={story.name} className="story-avatar" />

        <div className="story-info">
          <h3 className="story-name">{story.name}</h3>

          <p className="story-location">
            📍 {story.location}
          </p>

          <p className="story-outcome">{story.outcome}</p>
        </div>
      </div>

      <div className="story-meta">
        <span
          className="story-category"
          style={{
            backgroundColor: `${categoryColor}22`,
            color: categoryColor,
          }}
        >
          {story.course}
        </span>

        <span className="story-duration">⏱ {story.duration}</span>
      </div>

      <p className="story-quote">
        {expanded ? story.quote : shortQuote}

        {story.quote.length > 120 && (
          <button
            type="button"
            className="read-more-btn"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </p>
    </article>
  );
}

export default function SuccessStories() {
  return (
    <section className="stories-section">
      <div className="container">
        <div className="section-header">
          <span>Success Stories</span>

          <h2>
            Real results from{" "}
            <span className="gradient-text">our graduates</span>
          </h2>

          <p>
            Over 98% of our graduates report a meaningful career change within
            6 months. Here are some of their stories.
          </p>
        </div>

        <div className="stories-grid">
          {stories.map((story, index) => (
            <StoryCard key={index} story={story} />
          ))}
        </div>

        <div className="stats-container">
          <div className="stats-box">
            <div className="value">2,500+</div>
            <div className="label">Graduates</div>
          </div>

          <div className="stats-box">
            <div className="value">98%</div>
            <div className="label">Career Change Rate</div>
          </div>

          <div className="stats-box">
            <div className="value">6 mo</div>
            <div className="label">Avg. Time to Job</div>
          </div>
        </div>
      </div>
    </section>
  );
}