import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

function Home() {
  const navigate = useNavigate();

  const handleSOS = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        alert(
          "🚨 Emergency Alert Sent!\n\n" +
            "Latitude: " +
            position.coords.latitude +
            "\nLongitude: " +
            position.coords.longitude +
            "\n\nNearby hospitals have been notified."
        );
      },
      () => {
        alert("Location access denied");
      }
    );
  };

  const features = [
    {
      icon: "🏥",
      title: "Find Hospitals",
      desc: "Discover nearby multi-specialty hospitals with ratings and directions.",
    },
    {
      icon: "👨‍⚕️",
      title: "Expert Doctors",
      desc: "Browse verified doctors by specialty and book appointments instantly.",
    },
    {
      icon: "📅",
      title: "Book Appointments",
      desc: "Schedule appointments online with flexible payment options.",
    },
    {
      icon: "🤖",
      title: "AI Health Assistant",
      desc: "Get general wellness guidance from our AI medical assistant.",
    },
    {
      icon: "🚨",
      title: "Emergency SOS",
      desc: "Send your location to nearby hospitals during emergencies.",
    },
    {
      icon: "📋",
      title: "Health Records",
      desc: "Manage your profile, appointments, and medical history in one place.",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              🏥 Trusted Healthcare Network
            </div>
            <h1>
              Exceptional doctors <span className="highlight">dedicated to your care</span>
            </h1>
            <p>
              CareGuru is a modern healthcare platform designed to simplify
              hospital discovery, appointment booking, emergency support, and
              AI-based health guidance — all in one place.
            </p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => navigate("/hospitals")}>
                Find a Hospital
              </button>
              <button className="btn-outline" onClick={handleSOS}>
                Emergency SOS
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card">
              <div className="hero-badge" style={{ marginBottom: 16 }}>
                📅 Book in 60 seconds
              </div>
              <h3>Book Your Appointment</h3>
              <p>
                Select a hospital, choose your doctor, and confirm your slot
                — all without waiting on hold.
              </p>
              <div className="hero-stats">
                <div className="stat">
                  <span className="number">500+</span>
                  <span className="label">Hospitals</span>
                </div>
                <div className="stat">
                  <span className="number">1K+</span>
                  <span className="label">Doctors</span>
                </div>
                <div className="stat">
                  <span className="number">24/7</span>
                  <span className="label">Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features section">
        <div className="container">
          <div className="section-header">
            <h2>Everything you need for better health</h2>
            <p>
              From finding the right specialist to managing your appointments,
              CareGuru makes healthcare simple and accessible.
            </p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card" key={i}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </>
  );
}

export default Home;
