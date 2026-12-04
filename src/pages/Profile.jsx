import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useAuth } from "../context/useAuth";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

function Profile() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      try {
        const snap = await getDoc(doc(db, "users", user.uid));
        if (snap.exists()) {
          setProfileData(snap.data().profile || {});
        }
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      }
    };
    fetchProfile();
  }, [user]);

  useEffect(() => {
    document.body.classList.remove("light-navbar");
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />
        <section className="section">
          <div className="container">
            <div className="empty-state" style={{ padding: "60px 24px" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a" }}>Loading...</h2>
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
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
            <h2 style={{ fontSize: "32px", fontWeight: "800", color: "#0f172a" }}>My Profile</h2>
            <div style={{ display: "flex", gap: 12 }}>
              <button className="btn btn-sm" style={{ background: "#0ea5e9", color: "#fff" }} onClick={() => navigate("/appointments")}>Appointments</button>
              <button className="btn btn-sm" style={{ background: "#fff", border: "1px solid #e2e8f0", color: "#0f172a" }} onClick={() => navigate("/profile/edit")}>Edit Profile</button>
            </div>
          </div>

          {user ? (
            <>
              <div className="card-base" style={{ marginBottom: 40, overflow: "visible" }}>
                <div className="card-content" style={{ padding: "40px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24 }}>
                    <div className="avatar-circle" style={{ width: 80, height: 80, borderRadius: "50%", background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", border: "1px solid #e2e8f0" }}>
                      {profileData?.image ? (
                        <img src={profileData.image} alt="Profile" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                      ) : user?.photoURL ? (
                        <img src={user.photoURL} alt="Profile" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                      ) : (
                        <span>👤</span>
                      )}
                    </div>
                    <div>
                      <p style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", margin: 0 }}>{user.displayName || "User Name"}</p>
                      <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>{user.email || "User Email"}</p>
                    </div>
                    <div style={{ marginLeft: "auto" }}>
                      <button className="btn btn-sm" style={{ background: "#ef4444", color: "#fff" }} onClick={async () => await signOut(auth)}>Sign Out</button>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
                    <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                      <p style={{ fontSize: "12px", fontWeight: "600", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>Age</p>
                      <p style={{ fontSize: "16px", fontWeight: "600", color: "#0f172a", margin: 0 }}>{profileData?.age || "—"}</p>
                    </div>
                    <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                      <p style={{ fontSize: "12px", fontWeight: "600", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>Gender</p>
                      <p style={{ fontSize: "16px", fontWeight: "600", color: "#0f172a", margin: 0 }}>{profileData?.gender || "—"}</p>
                    </div>
                    <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                      <p style={{ fontSize: "12px", fontWeight: "600", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>Blood Group</p>
                      <p style={{ fontSize: "16px", fontWeight: "600", color: "#0f172a", margin: 0 }}>{profileData?.bloodGroup || "—"}</p>
                    </div>
                    <div style={{ padding: "16px", background: "#f8fafc", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                      <p style={{ fontSize: "12px", fontWeight: "600", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>Contact</p>
                      <p style={{ fontSize: "16px", fontWeight: "600", color: "#0f172a", margin: 0 }}>{profileData?.contact || "—"}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ textAlign: "center" }}>
                <button className="btn btn-sm" style={{ background: "#fff", border: "1px solid #e2e8f0", color: "#0f172a" }} onClick={() => navigate("/appointments")}>View My Appointments</button>
              </div>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "60px 24px" }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", margin: "0 auto 20px", border: "1px solid #e2e8f0" }}>👤</div>
              <h2 style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", marginBottom: 12 }}>Welcome to CareGuru</h2>
              <p style={{ color: "#64748b", marginBottom: 24, maxWidth: 400, marginLeft: "auto", marginRight: "auto" }}>Sign in to access your profile, book appointments, and manage your health records.</p>
              <button className="btn btn-primary btn-lg" onClick={async () => {
                try {
                  await signInWithPopup(auth, provider);
                } catch (err) {
                  console.error("Google login error:", err);
                  alert(err.message);
                }
              }}>Log in with Google</button>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Profile;
