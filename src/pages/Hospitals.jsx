import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import hospitalsData from "../data/hospitals";
import card1 from "../assets/card1.jpeg";

function Hospitals() {
  const navigate = useNavigate();
  const [hospitals, setHospitals] = useState(hospitalsData);
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.body.classList.remove("light-navbar");
  }, []);

  const handleSearch = (e) => {
    const text = e.target.value.toLowerCase();
    setQuery(text);
    const filtered = hospitalsData.filter((h) =>
      h.name.toLowerCase().includes(text) ||
      h.description.toLowerCase().includes(text)
    );
    setHospitals(filtered);
  };

  const openMaps = (h) => {
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${h.lat},${h.lng}`,
      "_blank"
    );
  };

  return (
    <>
      <Navbar />
      <section className="section">
        <div className="container">
          <div className="section-header" style={{ textAlign: "left", maxWidth: "none", marginBottom: 32 }}>
            <h2>Find a Hospital</h2>
            <p>Discover multi-specialty healthcare facilities near you.</p>
          </div>

          <div className="form-group" style={{ marginBottom: 32, maxWidth: 500 }}>
            <input
              type="text"
              placeholder="Search hospitals, cities, or specialties"
              className="form-control"
              value={query}
              onChange={handleSearch}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 28 }}>
            {hospitals.map((hospital) => (
              <div className="card-base" key={hospital.id} onClick={() => navigate(`/hospital/${hospital.id}`)} style={{ cursor: "pointer" }}>
                <div className="card-image">
                  <img src={card1} alt={hospital.name} />
                </div>
                <div className="card-content">
                  <h3>{hospital.name}</h3>
                  <p>{hospital.description}</p>
                  <p style={{ fontSize: "13px", color: "#64748b", marginBottom: 0 }}>
                    📍 {hospital.address}
                  </p>
                </div>
                <div className="card-footer">
                  <button className="btn btn-sm" style={{ background: "#eff6ff", color: "#0ea5e9", padding: "8px 16px" }} onClick={(e) => { e.stopPropagation(); openMaps(hospital); }}>
                    View Route
                  </button>
                  <span className="price">₹ Consultation</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Hospitals;
