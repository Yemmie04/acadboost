import { useState } from "react";
import { EDUCATION_LEVELS, LEVEL_SUBJECTS, STUDY_GOALS } from "../data/onboarding";
import { subjectBg, subjectColor } from "../utils/colors";

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [level, setLevel] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [goal, setGoal] = useState(null);
  const [customSubject, setCustomSubject] = useState("");

  const totalSteps = 4;

  function toggleSubject(subject) {
    setSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
  }

  function addCustomSubject() {
    const trimmed = customSubject.trim();
    if (!trimmed) return;
    if (!subjects.includes(trimmed)) {
      setSubjects((prev) => [...prev, trimmed]);
    }
    setCustomSubject("");
  }

  function handleNext() {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      onComplete({ name, level, subjects, goal });
    }
  }

  function canProceed() {
    if (step === 0) return name.trim().length > 0;
    if (step === 1) return level !== null;
    if (step === 2) return subjects.length > 0;
    if (step === 3) return goal !== null;
    return false;
  }

  const availableSubjects = level ? LEVEL_SUBJECTS[level] : [];
  const customSubjects = subjects.filter((s) => !availableSubjects.includes(s));

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F8FAF9",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      display: "flex",
      flexDirection: "column",
      maxWidth: 430,
      margin: "0 auto",
    }}>

      {step > 0 && (
        <div style={{ padding: "20px 20px 0" }}>
          <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                style={{
                  flex: 1, height: 4, borderRadius: 4,
                  background: i <= step ? "#1D9E75" : "#E5E7EB",
                  transition: "background 0.3s",
                }}
              />
            ))}
          </div>
          <div style={{ fontSize: 12, color: "#6B7280" }}>
            Step {step + 1} of {totalSteps}
          </div>
        </div>
      )}

      <div style={{ flex: 1, padding: "24px 20px", display: "flex", flexDirection: "column" }}>

        {step === 0 && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{
              width: 72, height: 72, background: "#1D9E75", borderRadius: 20,
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: 24,
            }}>
              <span style={{ color: "#fff", fontWeight: 900, fontSize: 32 }}>A</span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#18181B", marginBottom: 8, letterSpacing: -0.5 }}>
              Welcome to AcadBoost 👋
            </div>
            <div style={{ fontSize: 15, color: "#6B7280", marginBottom: 32, lineHeight: 1.6 }}>
              Your personal study companion. Let's set things up so the app works just for you.
            </div>
            <div style={{ fontSize: 13, color: "#18181B", fontWeight: 600, marginBottom: 8 }}>
              What's your name?
            </div>
            <input
              type="text"
              placeholder="e.g. Adegoke Enoch"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: "100%", padding: "14px 16px", borderRadius: 12,
                border: "1.5px solid #E5E7EB", background: "#fff",
                fontSize: 15, outline: "none", color: "#18181B", boxSizing: "border-box",
              }}
            />
          </div>
        )}

        {step === 1 && (
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#18181B", marginBottom: 8, letterSpacing: -0.5 }}>
              What level are you? 🎒
            </div>
            <div style={{ fontSize: 14, color: "#6B7280", marginBottom: 24 }}>
              This helps us show you the right subjects and content.
            </div>
            {EDUCATION_LEVELS.map((l) => (
              <div
                key={l.id}
                onClick={() => { setLevel(l.id); setSubjects([]); }}
                style={{
                  display: "flex", alignItems: "center", gap: 14,
                  padding: "16px 18px", borderRadius: 14, marginBottom: 12,
                  border: level === l.id ? "2px solid #1D9E75" : "1.5px solid #E5E7EB",
                  background: level === l.id ? "#E1F5EE" : "#fff",
                  cursor: "pointer", transition: "all 0.2s",
                }}
              >
                <div style={{ fontSize: 28 }}>{l.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#18181B" }}>{l.label}</div>
                  <div style={{ fontSize: 12, color: "#6B7280" }}>{l.grades}</div>
                </div>
                <div style={{
                  width: 22, height: 22, borderRadius: "50%",
                  border: level === l.id ? "none" : "2px solid #E5E7EB",
                  background: level === l.id ? "#1D9E75" : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: 12, fontWeight: 700,
                }}>
                  {level === l.id ? "✓" : ""}
                </div>
              </div>
            ))}
          </div>
        )}

        {step === 2 && (
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#18181B", marginBottom: 8, letterSpacing: -0.5 }}>
              Pick your subjects 📖
            </div>
            <div style={{ fontSize: 14, color: "#6B7280", marginBottom: 20 }}>
              Select your subjects or add ones not on the list.
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
              {availableSubjects.map((subject) => {
                const selected = subjects.includes(subject);
                return (
                  <div
                    key={subject}
                    onClick={() => toggleSubject(subject)}
                    style={{
                      padding: "10px 16px", borderRadius: 20,
                      border: selected ? "2px solid " + subjectColor(subject) : "1.5px solid #E5E7EB",
                      background: selected ? subjectBg(subject) : "#fff",
                      color: selected ? subjectColor(subject) : "#6B7280",
                      fontSize: 13, fontWeight: selected ? 700 : 400,
                      cursor: "pointer", transition: "all 0.2s",
                    }}
                  >
                    {selected ? "✓ " : ""}{subject}
                  </div>
                );
              })}

              {customSubjects.map((subject) => (
                <div
                  key={subject}
                  style={{
                    padding: "10px 16px", borderRadius: 20, display: "flex",
                    alignItems: "center", gap: 6,
                    border: "2px solid #534AB7",
                    background: "#EEEDFE", color: "#534AB7",
                    fontSize: 13, fontWeight: 700,
                  }}
                >
                  ✓ {subject}
                  <span
                    onClick={() => setSubjects((prev) => prev.filter((s) => s !== subject))}
                    style={{ cursor: "pointer", fontSize: 12, marginLeft: 2 }}
                  >
                    ✕
                  </span>
                </div>
              ))}
            </div>

            <div style={{ fontSize: 13, fontWeight: 600, color: "#18181B", marginBottom: 8 }}>
              Add a subject not on the list
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                type="text"
                placeholder="e.g. Further Mathematics"
                value={customSubject}
                onChange={(e) => setCustomSubject(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addCustomSubject()}
                style={{
                  flex: 1, padding: "10px 14px", borderRadius: 10,
                  border: "1.5px solid #E5E7EB", background: "#fff",
                  fontSize: 13, outline: "none", color: "#18181B",
                }}
              />
              <button
                onClick={addCustomSubject}
                style={{
                  padding: "10px 16px", borderRadius: 10,
                  background: "#1D9E75", color: "#fff", border: "none",
                  fontSize: 13, fontWeight: 700, cursor: "pointer",
                }}
              >
                + Add
              </button>
            </div>

            {subjects.length > 0 && (
              <div style={{ marginTop: 12, fontSize: 13, color: "#1D9E75", fontWeight: 600 }}>
                {subjects.length} subject{subjects.length > 1 ? "s" : ""} selected
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#18181B", marginBottom: 8, letterSpacing: -0.5 }}>
              Set your study goal 🎯
            </div>
            <div style={{ fontSize: 14, color: "#6B7280", marginBottom: 24 }}>
              How much time can you commit to studying each day?
            </div>
            {STUDY_GOALS.map((g) => (
              <div
                key={g.id}
                onClick={() => setGoal(g.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 14,
                  padding: "18px 20px", borderRadius: 14, marginBottom: 12,
                  border: goal === g.id ? "2px solid #1D9E75" : "1.5px solid #E5E7EB",
                  background: goal === g.id ? "#E1F5EE" : "#fff",
                  cursor: "pointer", transition: "all 0.2s",
                }}
              >
                <div style={{ fontSize: 28 }}>{g.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#18181B" }}>{g.label}</div>
                  <div style={{ fontSize: 12, color: "#6B7280" }}>{g.description}</div>
                </div>
                <div style={{
                  width: 22, height: 22, borderRadius: "50%",
                  border: goal === g.id ? "none" : "2px solid #E5E7EB",
                  background: goal === g.id ? "#1D9E75" : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: 12, fontWeight: 700,
                }}>
                  {goal === g.id ? "✓" : ""}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      <div style={{ padding: "16px 20px 32px" }}>
        <button
          onClick={handleNext}
          disabled={!canProceed()}
          style={{
            width: "100%", padding: "16px", borderRadius: 14,
            background: canProceed() ? "#1D9E75" : "#E5E7EB",
            color: canProceed() ? "#fff" : "#9CA3AF",
            border: "none", fontSize: 16, fontWeight: 700,
            cursor: canProceed() ? "pointer" : "not-allowed",
            transition: "all 0.2s",
          }}
        >
          {step === totalSteps - 1 ? "Let's go! 🚀" : "Continue →"}
        </button>
        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            style={{
              width: "100%", padding: "12px", marginTop: 8,
              background: "transparent", border: "none",
              fontSize: 14, color: "#6B7280", cursor: "pointer",
            }}
          >
            ← Go back
          </button>
        )}
      </div>
    </div>
  );
}