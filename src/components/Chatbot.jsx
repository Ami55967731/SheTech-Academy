import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/chatbot.css";

export default function Chatbot({ startOpen = false }) {
  const [open, setOpen] = useState(Boolean(startOpen));
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I am Ree, your SheTech assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const quickReplies = ["Explore Courses", "Find a Mentor", "Apply for Scholarship", "Contact Support"];
  const navigate = useNavigate();

  const send = (text) => {
    if (!text || !text.trim()) return; //* ignore empty messages

    const trimmed = text.trim(); //* remove all space and keep prev message
    setMessages((prev) => [...prev, { from: "user", text: trimmed }]);

    const t = trimmed.toLowerCase(); //* convert text to lowercase
    const botReplies = [];
    let doNavigate = null;

    if (trimmed === "Explore Courses" || t.includes("explore") || t.includes("course") || t.includes("courses") || t.includes("enroll") || t.includes("apply")) {
      botReplies.push("You can search our available courses on the Courses page. Click any course to view details.");
      botReplies.push("To enroll, you will need to login or create an account first. Ready to get started?");
      doNavigate = "/courses";
    } else if (trimmed === "Find a Mentor" || t.includes("mentor")) {
      botReplies.push("Our mentors are experienced industry professionals. Visit the Mentors section on the homepage to see profiles and book sessions.");
    } else if (trimmed === "Apply for Scholarship" || t.includes("scholarship")) {
      botReplies.push("We offer scholarships and discounts periodically. Please check the All Courses or contact admissions for current opportunities.");
    } else if (trimmed === "Contact Support" || t.includes("issue") || t.includes("problem") || t.includes("help") || t.includes("support") || t.includes("bug")) {
      botReplies.push("Sorry you are having issues. Please email customer service at ekemmarejoice@gmail.com or call +2347055967731 / +2349039066330.");
      botReplies.push("If you want, I can open an email client link for you.");
    } else if (t.includes("price") || t.includes("cost") || t.includes("fee")) {
      botReplies.push("Course pricing varies. On the course detail page you will find pricing and payment options. Want me to open the Courses page?");
    } else {  //* FALLBACK MESSAGE
      botReplies.push("Thanks for your message. I can help with course searches, mentors, scholarships, or support contact details. What would you like?");
    }

    setTimeout(() => {
      setMessages((prev) => [...prev, ...botReplies.map((reply) => ({ from: "bot", text: reply }))]);
      if (doNavigate) navigate(doNavigate);
    }, 300); //* O.3 SECONDS

    setInput("");
  };

  return (  //* WHAT USERS SEE
    <>
      {open && ( //* SHOW CHATBOT WHEN OPEN= TRUE
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-avatar">R</div>
            <div className="chatbot-title">
              <h4>Ree</h4>
              <p>Online</p>
            </div>
            <button
              type="button"
              className="chatbot-close"
              onClick={() => setOpen(false)}
            >
              X
            </button>
          </div>

          <div className="chatbot-messages"> 
            {messages.map((m, i) => (  //* LOOP THROUGH ALL MESSAGE
              <div
                key={i}
                className={`chat-message ${m.from}`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="chatbot-input-area">
            <div className="chatbot-quick-replies">
              {quickReplies.map((q) => (  //*CREATE BUTTON LIKE EXPLORECOURSES
                <button
                  type="button"
                  key={q}
                  className="quick-reply-btn"
                  onClick={() => send(q)}
                >
                  {q}
                </button>
              ))}
            </div>
            <div className="chatbot-input-group">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send(input)}
                placeholder="Type a message..."
                className="chatbot-input"
              />
              <button
                type="button"
                className="chatbot-send-btn"
                onClick={() => send(input)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      <button //* CREATES A FLOATING BUTTON
        type="button"
        className="chatbot-fab"
        onClick={() => setOpen(!open)}
      >
        {open ? ( //* CHANGE THE ICON TO A MULTIPLICATION BUTTON
          <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}

        {!open && <span className="chatbot-fab-badge">1</span>}
      </button>
    </>
  );
}