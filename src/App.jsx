import { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import Auth from "./screens/Auth";
import Dashboard from "./screens/Dashboard";
import Planner from "./screens/Planner";
import Grades from "./screens/Grades";
import Quizzes from "./screens/Quizzes";
import Onboarding from "./screens/Onboarding";
import Profile from "./screens/Profile";

export default function App() {
  const [dark, setDark] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [onboarded, setOnboarded] = useState(false);
  const [user, setUser] = useState(null);
  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const surface = dark ? "#1F1F23" : "#FFFFFF";
  const textMuted = dark ? "#A1A1AA" : "#6B7280";
  const border = dark ? "#3F3F46" : "#E5E7EB";
  const bg = dark ? "#18181B" : "#F8FAF9";

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setAuthUser(firebaseUser);
        const snap = await getDoc(doc(db, "users", firebaseUser.uid));
        if (snap.exists()) {
          setUser(snap.data());
          setOnboarded(true);
        }
      } else {
        setAuthUser(null);
        setUser(null);
        setOnboarded(false);
      }
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  async function handleOnboardingComplete(data) {
    setUser(data);
    setOnboarded(true);
    if (authUser) {
      await setDoc(doc(db, "users", authUser.uid), data);
    }
  }

  async function handleUpdateUser(data) {
    setUser(data);
    if (authUser) {
      await setDoc(doc(db, "users", authUser.uid), data, { merge: true });
    }
  }

  async function handleSignOut() {
    await signOut(auth);
    setOnboarded(false);
    setUser(null);
    setActiveTab("dashboard");
  }

  if (authLoading) {
    return (
      <div style={{
        minHeight: "100vh", background: "#F8FAF9",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: 64, height: 64, background: "#1D9E75", borderRadius: 18,
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px",
          }}>
            <span style={{ color: "#fff", fontWeight: 900, fontSize: 28 }}>A</span>
          </div>
          <div style={{ fontSize: 16, color: "#6B7280" }}>Loading AcadBoost...</div>
        </div>
      </div>
    );
  }

  if (!authUser) {
    return <Auth onAuth={() => setAuthLoading(true)} />;
  }

  if (!onboarded) {
    return (
      <Onboarding onComplete={handleOnboardingComplete} />
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: bg,
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      maxWidth: 430,
      margin: "0 auto",
      position: "relative",
    }}>

      <div style={{
        background: surface,
        borderBottom: "1px solid " + border,
        padding: "0 20px",
        height: 60,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          fontWeight: 800, fontSize: 18, color: "#1D9E75", letterSpacing: -0.5,
        }}>
          <div style={{
            width: 32, height: 32, background: "#1D9E75", borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ color: "#fff", fontWeight: 900, fontSize: 14 }}>A</span>
          </div>
          AcadBoost
        </div>
        <div style={{ fontSize: 12, color: textMuted }}>
          {activeTab === "dashboard" ? "Home" : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
        </div>
        <div style={{ width: 70 }} />
      </div>

      {activeTab === "dashboard" && (
        <Dashboard dark={dark} setDark={setDark} user={user} />
      )}
      {activeTab === "planner" && (
        <Planner dark={dark} authUser={authUser} />
      )}
      {activeTab === "grades" && (
        <Grades dark={dark} authUser={authUser} />
      )}
      {activeTab === "quizzes" && (
        <Quizzes dark={dark} />
      )}
      {activeTab === "profile" && (
        <Profile
          dark={dark}
          setDark={setDark}
          user={user}
          setUser={handleUpdateUser}
          onReset={handleSignOut}
        />
      )}

      <div style={{
        background: surface,
        borderTop: "1px solid " + border,
        display: "flex",
        justifyContent: "space-around",
        padding: "8px 0",
        position: "fixed",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "100%",
        maxWidth: 430,
        zIndex: 100,
      }}>
        {[
          { id: "dashboard", icon: "🏠", label: "Dashboard" },
          { id: "planner", icon: "📅", label: "Planner" },
          { id: "grades", icon: "📊", label: "Grades" },
          { id: "quizzes", icon: "❓", label: "Quizzes" },
          { id: "profile", icon: "👤", label: "Profile" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              padding: "6px 10px",
              borderRadius: 12,
              cursor: "pointer",
              color: activeTab === tab.id ? "#1D9E75" : textMuted,
              background: activeTab === tab.id ? "#E1F5EE" : "transparent",
              fontSize: 10,
              fontWeight: activeTab === tab.id ? 700 : 400,
              border: "none",
            }}
          >
            <span style={{ fontSize: 20 }}>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}