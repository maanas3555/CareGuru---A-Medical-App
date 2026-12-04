import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/useAuth";

function Appointments() {
  const { user } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const snap = await getDoc(doc(db, "users", user.uid));
        if (snap.exists()) {
          setTickets(snap.data().appointments || []);
        }
      } catch (error) {
        console.error("Failed to fetch appointments", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, [user]);

  useEffect(() => {
    document.body.classList.remove("light-navbar");
  }, []);

  return (
    <>
      <Navbar />
      <section className="section">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
            <h2 style={{ fontSize: "32px", fontWeight: "800", color: "#0f172a" }}>My Appointments</h2>
            <Link to="/hospitals" className="btn btn-sm" style={{ background: "#0ea5e9", color: "#fff" }}>Book New</Link>
          </div>

          {loading ? (
            <div className="empty-state" style={{ padding: "60px 24px" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Loading...</h2>
            </div>
          ) : tickets.length === 0 ? (
            <div className="empty-state">
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", margin: "0 auto 20px", border: "1px solid #e2e8f0" }}>📅</div>
              <h2 style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", marginBottom: 12 }}>No appointments yet</h2>
              <p style={{ color: "#64748b", marginBottom: 24 }}>You haven't booked any appointments. Start by finding a hospital or doctor.</p>
              <Link to="/hospitals" className="btn-primary">Book Your First Appointment</Link>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 20 }}>
              {tickets.map((t, i) => (
                <div key={i} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "24px", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <span style={{ fontSize: "12px", fontWeight: "700", color: "#0ea5e9", background: "#eff6ff", padding: "4px 10px", borderRadius: "20px" }}>#{t.ticketId}</span>
                  </div>
                  <p style={{ fontSize: "15px", fontWeight: "600", color: "#0f172a", marginBottom: 4 }}>{t.doctorName}</p>
                  <p style={{ fontSize: "13px", color: "#64748b", marginBottom: 4 }}>{t.field}</p>
                  <div style={{ display: "flex", gap: 16, fontSize: "13px", color: "#64748b", marginBottom: 16 }}>
                    <span>📅 {t.date}</span>
                    <span>🕒 {t.time}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: "11px", fontWeight: "700", color: "#059669", textTransform: "uppercase", letterSpacing: "0.5px" }}>Paid</span>
                    <span style={{ fontSize: "12px", color: "#64748b" }}>{t.paymentMethod}</span>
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

export default Appointments;
