import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "light";
    }
    return "light";
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark-theme");
    } else {
      document.documentElement.classList.remove("dark-theme");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="nav-wrapper">
      <div className="navbar">
        <Link to="/" className="brand">
          <div className="brand-mark">CG</div>
          Care<span style={{ color: "#0ea5e9" }}>Guru</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/hospitals" className="nav-link">Hospitals</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/chatbot" className="nav-link">AI Assistant</Link>
        </div>

        <div className="nav-actions">
          <button className="nav-btn theme-toggle" onClick={toggleTheme} title="Toggle theme">
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button className="nav-btn" onClick={scrollToContact}>
            Contact
          </button>
          <Link to="/book-appointment" className="nav-btn nav-btn-primary">
            Book Appointment
          </Link>
          <div
            className="profile-icon"
            onClick={() => navigate("/profile")}
            title="Profile"
          >
            👤
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
