import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import hospitals from "../data/hospitals";

function HospitalDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const hospital = hospitals.find((h) => h.id === parseInt(id));

  if (!hospital) {
    return (
      <>
        <Navbar />
        <section className="section">
          <div className="container">
            <div className="empty-state">
              <h2>Hospital Not Found</h2>
              <p>The hospital you're looking for doesn't exist.</p>
              <Link to="/hospitals" className="btn-primary">Browse Hospitals</Link>
            </div>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  const doctors = Array.isArray(hospital.doctors) ? hospital.doctors : [];

  return (
    <>
      <Navbar />
      <section className="section">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
            <div>
              <h2 style={{ fontSize: "32px", fontWeight: "800", color: "#0f172a", marginBottom: 8 }}>{hospital.name}</h2>
              <p style={{ color: "#64748b" }}>{hospital.description}</p>
            </div>
            <button className="btn btn-primary" onClick={() => navigate("/hospitals")}>← Back to Hospitals</button>
          </div>

          <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#0f172a", marginBottom: 24 }}>Doctors at {hospital.name}</h3>

          {doctors.length === 0 ? (
            <div className="empty-state" style={{ padding: "40px 24px" }}>
              <h2>No doctors available</h2>
              <p>There are no doctors listed for this hospital at the moment.</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 28 }}>
              {doctors.map((doctor, index) => (
                <div className="card-base" key={index} onClick={() => navigate("/book-appointment", { state: { doctor, hospitalName: hospital.name } })}>
                  <div className="card-image">
                    <img src={doctor.image || "/doctors/default.jpg"} alt={doctor.name} />
                  </div>
                  <div className="card-content">
                    <h3>{doctor.name}</h3>
                    <p style={{ color: "#0ea5e9", fontWeight: "600", marginBottom: 12 }}>{doctor.field}</p>
                    <p style={{ fontSize: "14px", color: "#64748b", marginBottom: 0 }}>Available for appointments</p>
                  </div>
                  <div className="card-footer">
                    <button className="btn btn-sm" style={{ background: "#0ea5e9", color: "#fff", padding: "10px 20px" }}>
                      Book Appointment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}

export default HospitalDetails;
