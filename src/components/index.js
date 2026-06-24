// ─────────────────────────────────────────────────────────
// components/index.js — Central export barrel file
// This file re-exports every component so that home.jsx
// can import them all from one single path: "../components"
// instead of importing each file one by one.
// ─────────────────────────────────────────────────────────

export { default as Navbar }         from "./Navbar";          // Top sticky navigation bar
export { default as Hero }           from "./Hero";            // Landing banner with headline + cover photo
export { default as Stats }          from "./Stats";           // Floating stats card (learners, courses, mentors, rate)
export { default as Features }       from "./Features";        // "Why SheTech?" 2×2 feature grid
export { default as CourseCard }     from "./CourseCard";      // Reusable single course card (used inside a courses section)
export { default as Mentors }        from "./Mentors";         // Mentor profiles grid (note: exported as "Mentors")
export { default as SuccessStories } from "./SuccessStories";  // Graduate testimonials grid
export { default as CTA }            from "./CTA";             // Dark call-to-action section
export { default as Footer }         from "./Footer";          // Site footer with links + newsletter
export { default as Chatbot }        from "./Chatbot";   
export { default as Dashboard }      from "./Dashboard";     // Floating chat widget
