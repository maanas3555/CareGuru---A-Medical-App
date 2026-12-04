import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getAIResponse } from "../services/aiService";

function Chatbot() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const recommendations = [
    "Prepare me a diet plan",
    "Healthy daily routine",
    "Tips to improve immunity",
    "Common cold remedies",
  ];

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userText = input;
    const userMessage = { sender: "user", text: userText };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    const typingMessage = { sender: "ai", text: "AI is typing..." };
    setMessages((prev) => [...prev, typingMessage]);

    const aiReply = await getAIResponse(userText);

    setMessages((prev) => [
      ...prev.slice(0, -1),
      { sender: "ai", text: aiReply },
    ]);
  };

  return (
    <>
      <Navbar />
      <div className="chatbot-container">
        <div className="chat-left">
          <h3>AI Recommendations</h3>
          {recommendations.map((rec, index) => (
            <button
              key={index}
              className="recommend-btn"
              onClick={() => setInput(rec)}
            >
              {rec}
            </button>
          ))}

          <h4>Quick Actions</h4>
          <ul className="chat-history">
            <li>
              <Link to="/" style={{ color: "#0ea5e9", textDecoration: "none", display: "block", padding: "8px 0" }}>🏠 Go to Home</Link>
            </li>
            <li>
              <Link to="/hospitals" style={{ color: "#0ea5e9", textDecoration: "none", display: "block", padding: "8px 0" }}>🏥 Find Hospitals</Link>
            </li>
            <li>
              <Link to="/profile" style={{ color: "#0ea5e9", textDecoration: "none", display: "block", padding: "8px 0" }}>👤 My Profile</Link>
            </li>
            <li>
              <a href="#contact" style={{ color: "#0ea5e9", textDecoration: "none", display: "block", padding: "8px 0" }}>📞 Contact Support</a>
            </li>
          </ul>
        </div>

        <div className="chat-center">
          <div className="chat-area">
            {messages.length === 0 && (
              <p className="empty-chat">Start a conversation with your AI health assistant</p>
            )}
            {messages.map((msg, index) => (
              <div key={index} className={`chat-bubble ${msg.sender}`}>{msg.text}</div>
            ))}
          </div>

          <div className="chat-input">
            <input
              type="text"
              placeholder="Ask a health question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            />
            <button className="send-btn" onClick={handleSendMessage}>
              ➤
            </button>
          </div>
        </div>

        <div className={`chat-right ${menuOpen ? "open" : ""}`}>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
          <nav className="side-nav">
            <Link to="/">Home</Link>
            <Link to="/hospitals">Hospitals</Link>
            <Link to="/about">About</Link>
            <a href="#contact">Contact Us</a>
          </nav>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Chatbot;
