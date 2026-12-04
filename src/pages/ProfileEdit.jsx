import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/useAuth";

function ProfileEdit() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    bloodGroup: "",
    contact: "",
    image: "",
  });

  useEffect(() => {
    document.body.classList.remove("light-navbar");
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first");
      return;
    }
    try {
      await setDoc(doc(db, "users", user.uid), { profile: formData }, { merge: true });
      alert("Profile saved successfully");
      navigate("/profile");
    } catch (error) {
      console.error(error);
      alert("Failed to save profile");
    }
  };

  if (!user) {
    return (
      <>
        <Navbar />
        <section className="section">
          <div className="container">
            <div className="empty-state">
              <h2 style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a" }}>Please log in first</h2>
              <Link to="/" className="btn-primary">Go to Home</Link>
            </div>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: 600, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
              <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#0f172a" }}>Edit Profile</h2>
              <Link to="/profile" className="btn btn-sm" style={{ background: "#fff", border: "1px solid #e2e8f0", color: "#0f172a" }}>← Back</Link>
            </div>

            <form onSubmit={handleSave}>
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "32px", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}>
                <div style={{ marginBottom: 28 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
                    <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", border: "1px solid #e2e8f0" }}>
                      {formData.image ? (
                        <img src={formData.image} alt="Profile" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                      ) : (
                        <span>👤</span>
                      )}
                    </div>
                    <label className="camera-upload" style={{ cursor: "pointer", fontSize: "14px", color: "#0ea5e9", fontWeight: "600" }}>
                      📷 Change Photo
                      <input type="file" accept="image/*" hidden onChange={handleImageChange} />
                    </label>
                  </div>
                </div>

                <div className="form-group">
                  <label>Full Name</label>
                  <input name="name" placeholder="Enter your full name" className="form-control" value={formData.name} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label>Age</label>
                  <input name="age" type="number" placeholder="Enter your age" className="form-control" value={formData.age} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label>Gender</label>
                  <select name="gender" className="form-control" value={formData.gender} onChange={handleChange}>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Blood Group</label>
                  <select name="bloodGroup" className="form-control" value={formData.bloodGroup} onChange={handleChange}>
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Contact Number</label>
                  <input name="contact" type="tel" placeholder="Enter contact number" className="form-control" value={formData.contact} onChange={handleChange} />
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%", marginTop: 8 }}>Save Profile</button>
              </div>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default ProfileEdit;
