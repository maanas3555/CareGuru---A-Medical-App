function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="brand-mark">CG</div>
          Care<span style={{ color: "#0ea5e9" }}>Guru</span>
          <p className="footer-desc">
            CareGuru simplifies hospital discovery, appointment booking,
            emergency support, and AI-based health guidance. Your health,
            our priority.
          </p>
        </div>

        <div className="footer-col">
          <h4>Platform</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/hospitals">Hospitals</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/chatbot">AI Assistant</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="/profile">Profile</a></li>
            <li><a href="/appointments">Appointments</a></li>
            <li><a href="/profile/edit">Edit Profile</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Legal</h4>
          <ul>
            <li><a href="/about">Privacy Policy</a></li>
            <li><a href="/about">Terms of Service</a></li>
            <li><a href="/about">Medical Disclaimer</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Made by Group 10 as Mini Project named: CareGuru</p>
        <div className="footer-social">
          <a href="#" aria-label="Facebook">📘</a>
          <a href="#" aria-label="Twitter">🐦</a>
          <a href="#" aria-label="Instagram">📷</a>
          <a href="#" aria-label="LinkedIn">💼</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
