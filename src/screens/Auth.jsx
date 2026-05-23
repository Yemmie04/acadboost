import { useState } from "react";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

export default function Auth({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const inputStyle = {
    width: "100%",
    padding: "14px 16px",
    borderRadius: 12,
    border: "1.5px solid #E5E7EB",
    background: "#fff",
    fontSize: 15,
    outline: "none",
    color: "#18181B",
    boxSizing: "border-box",
    marginBottom: 12,
  };

  async function handleSubmit() {
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      if (mode === "signup") {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onAuth();
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setError("This email is already registered. Please log in.");
      } else if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password") {
        setError("Incorrect email or password. Please try again.");
      } else if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
    setLoading(false);
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F8FAF9",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "24px 20px",
      maxWidth: 430,
      margin: "0 auto",
      boxSizing: "border-box",
    }}>

      <div style={{
        width: 72, height: 72, background: "#1D9E75", borderRadius: 20,
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: 24,
      }}>
        <span style={{ color: "#fff", fontWeight: 900, fontSize: 32 }}>A</span>
      </div>

      <div style={{ fontSize: 28, fontWeight: 800, color: "#18181B", marginBottom: 8, letterSpacing: -0.5 }}>
        {mode === "login" ? "Welcome back 👋" : "Create account 🎓"}
      </div>
      <div style={{ fontSize: 15, color: "#6B7280", marginBottom: 32, lineHeight: 1.6 }}>
        {mode === "login"
          ? "Log in to continue your studies."
          : "Sign up to start your study journey."}
      </div>

      <div style={{ fontSize: 13, fontWeight: 600, color: "#18181B", marginBottom: 6 }}>
        Email address
      </div>
      <input
        type="email"
        placeholder="e.g. student@gmail.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
      />

      <div style={{ fontSize: 13, fontWeight: 600, color: "#18181B", marginBottom: 6 }}>
        Password
      </div>
      <input
        type="password"
        placeholder="At least 6 characters"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        style={inputStyle}
      />

      {error !== "" && (
        <div style={{
          background: "#FCEBEB", color: "#A32D2D",
          padding: "10px 14px", borderRadius: 10,
          fontSize: 13, marginBottom: 16, fontWeight: 500,
        }}>
          {error}
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          width: "100%", padding: "16px", borderRadius: 14,
          background: loading ? "#9FE1CB" : "#1D9E75",
          color: "#fff", border: "none",
          fontSize: 16, fontWeight: 700,
          cursor: loading ? "not-allowed" : "pointer",
          marginBottom: 16, transition: "all 0.2s",
        }}
      >
        {loading ? "Please wait..." : mode === "login" ? "Log in →" : "Create account →"}
      </button>

      <div style={{ textAlign: "center", fontSize: 14, color: "#6B7280" }}>
        {mode === "login" ? "Don't have an account? " : "Already have an account? "}
        <span
          onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); }}
          style={{ color: "#1D9E75", fontWeight: 700, cursor: "pointer" }}
        >
          {mode === "login" ? "Sign up" : "Log in"}
        </span>
      </div>

    </div>
  );
}