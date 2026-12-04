import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />
      <section className="section">
        <div className="container">
          <div className="about-page">
            <h2 style={{ fontSize: "36px", fontWeight: "800", color: "#0f172a", marginBottom: 24, letterSpacing: "-0.5px" }}>
              About CareGuru
            </h2>
            <p style={{ fontSize: "17px", color: "#334155", lineHeight: "1.8", marginBottom: 20 }}>
              CareGuru is a modern healthcare platform designed to simplify
              hospital discovery, appointment booking, emergency support, and
              AI-based health guidance — all in one place.
            </p>
            <p style={{ fontSize: "17px", color: "#334155", lineHeight: "1.8", marginBottom: 20 }}>
              Our mission is to make quality healthcare accessible to everyone
              by connecting patients with trusted doctors and hospitals through
              a seamless digital experience.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 32 }}>
              <Link to="/hospitals" className="btn btn-primary">Find Hospitals</Link>
              <Link to="/chatbot" className="btn btn-outline">Try AI Assistant</Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default About;
