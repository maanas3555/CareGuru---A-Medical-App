import { useLocation, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { doc, setDoc, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/useAuth";

function BookAppointment() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const doctor = location.state?.doctor || null;
  const hospitalName = location.state?.hospitalName || "Unknown Hospital";

  const [paymentMethod, setPaymentMethod] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.body.classList.remove("light-navbar");
  }, []);

  if (!doctor) {
    return (
      <>
        <Navbar />
        <section className="section">
          <div className="container">
            <div className="empty-state">
              <h2>No Doctor Selected</h2>
              <p>Please go back and select a doctor to book an appointment.</p>
              <Link to="/hospitals" className="btn-primary">Browse Hospitals</Link>
            </div>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  const handleProceed = async (e) => {
    e.preventDefault();
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }
    if (!user) {
      alert("Please login to book an appointment");
      return;
    }

    setSubmitting(true);

    const ticket = {
      ticketId: "OP-" + Math.floor(100000 + Math.random() * 900000),
      hospital: hospitalName,
      doctorName: doctor.name,
      field: doctor.field,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      paymentMethod,
    };

    try {
      const userRef = doc(db, "users", user.uid);
      await setDoc(userRef, { appointments: arrayUnion(ticket) }, { merge: true });
      await updateDoc(userRef, { appointments: arrayUnion(ticket) });
      alert("Appointment booked successfully!\nTicket sent to your email.");
      navigate("/profile");
    } catch (error) {
      console.error(error);
      alert("Failed to book appointment");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: 700, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
              <div>
                <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#0f172a", marginBottom: 6 }}>{doctor.name}</h2>
                <p style={{ color: "#64748b" }}>{hospitalName} • {doctor.field}</p>
              </div>
              <img src={doctor.image || "/doctors/default.jpg"} alt={doctor.name} style={{ width: 64, height: 64, borderRadius: "12px", objectFit: "cover" }} />
            </div>

            <form onSubmit={handleProceed}>
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "32px", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}>
                <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginBottom: 24 }}>Appointment Details</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
                  <div className="form-group">
                    <label>Doctor</label>
                    <input className="form-control" value={doctor.name} readOnly />
                  </div>
                  <div className="form-group">
                    <label>Hospital</label>
                    <input className="form-control" value={hospitalName} readOnly />
                  </div>
                </div>
                <div className="form-group" style={{ marginBottom: 24 }}>
                  <label>Payment Method</label>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {[
                      { value: "GPay", label: "GPay" },
                      { value: "Credit / Debit Card", label: "Credit / Debit Card" },
                      { value: "Other UPI", label: "Other UPI" },
                      { value: "Razorpay / Paytm", label: "Razorpay / Paytm" },
                    ].map((p) => (
                      <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: "15px", color: "#334155" }} key={p.value}>
                        <input
                          type="radio"
                          name="payment"
                          value={p.value}
                          checked={paymentMethod === p.value}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          style={{ accentColor: "#0ea5e9" }}
                        />
                        {p.label}
                      </label>
                    ))}
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  disabled={submitting}
                  style={{ width: "100" }}
                >
                  {submitting ? "Processing..." : "Confirm & Pay"}
                </button>
              </div>
              <p style={{ marginTop: 16, fontSize: "13px", color: "#64748b", textAlign: "center" }}>
                Your appointment will be confirmed shortly. You'll receive a ticket via email.
              </p>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default BookAppointment;
