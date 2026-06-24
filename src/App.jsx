import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./components/Dashboard";
import Profile from "./pages/Profile";
import Press from "./pages/Press";
import HelpCenter from "./pages/HelpCenter";
import Community from "./pages/Community";
import Courses from "./pages/Courses";
import Mentorship from "./pages/Mentorship";
import ChatPage from "./pages/ChatPage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Scholarships from "./pages/Scholarships";
import Bootcamps from "./pages/bootcamps";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import RegistrationSuccess from "./pages/RegistrationSuccess";

export default function App() {

  useEffect(() => {
    const saved = localStorage.getItem("shetech_theme_dark") === "true";
    document.documentElement.classList.toggle("dark", saved);
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:id" element={<BlogDetails />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/mentorship" element={<Mentorship />} />
      <Route path="/community" element={<Community />} />
      <Route path="/help" element={<HelpCenter />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/press" element={<Press />} />
      <Route path="/chat" element={<ChatPage />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/scholarships" element={<Scholarships />} />
      <Route path="/bootcamps" element={<Bootcamps />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/success" element={<RegistrationSuccess />} />
    </Routes>
  );
}