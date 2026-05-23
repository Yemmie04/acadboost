import { useState } from "react";
import Avatar from "../components/Avatar";
import { EDUCATION_LEVELS, LEVEL_SUBJECTS, STUDY_GOALS } from "../data/onboarding";
import { subjectBg, subjectColor } from "../utils/colors";

export default function Profile({ dark, setDark, user, setUser, onReset }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user ? user.name : "");
  const [level, setLevel] = useState(user ? user.level : null);
  const [subjects, setSubjects] = useState(user ? user.subjects : []);
  const [goal, setGoal] = useState(user ? user.goal : null);
  const [customSubject, setCustomSubject] = useState("");

  const surface = dark ? "#1F1F23" : "#FFFFFF";
  const text = dark ? "#F4F4F5" : "#18181B";
  const textMuted = dark ? "#A1A1AA" : "#6B7280";
  const border = dark ? "#3F3F46" : "#E5E7EB";
  const bg = dark ? "#18181B" : "#F8FAF9";

  const card = {
    background: surface,
    borderRadius: 16,
    border: "1px solid " + border,
    padding: "16px 18px",
    marginBottom: 14,
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 10,
    border: "1.5px solid " + border,
    background: bg,
    color: text,
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box",
  };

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

  function saveChanges() {
    setUser({ ...user, name, level, subjects, goal });
    setEditing(false);
  }

  function cancelEdit() {
    setName(user ? user.name : "");
    setLevel(user ? user.level : null);
    setSubjects(user ? user.subjects : []);
    setGoal(user ? user.goal : null);
    setCustomSubject("");
    setEditing(false);
  }

  const availableSubjects = level ? LEVEL_SUBJECTS[level] : [];
  const customSubjects = subjects.filter((s) => !availableSubjects.includes(s));
  const currentLevel = EDUCATION_LEVELS.find((l) => l.id === level);
  const currentGoal = STUDY_GOALS.find((g) => g.id === goal);

  return (
    <div style={{ padding: "16px 16px 80px" }}>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5, color: text }}>
          My Profile
        </div>
        <button
          onClick={() => editing ? cancelEdit() : setEditing(true)}
          style={{
            background: editing ? "#FCEBEB" : "#E1F5EE",
            color: editing ? "#A32D2D" : "#0F6E56",
            border: "none", borderRadius: 10,
            padding: "8px 16px", fontSize: 13,
            fontWeight: 700, cursor: "pointer",
          }}
        >
          {editing ? "Cancel" : "Edit profile"}
        </button>
      </div>

      <div style={{ ...card, display: "flex", alignItems: "center", gap: 14 }}>
        <Avatar name={user ? user.name : "S"} />
        <div style={{ flex: 1 }}>
          {editing ? (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
              placeholder="Your name"
            />
          ) : (
            <>
              <div style={{ fontSize: 17, fontWeight: 800, color: text }}>
                {user ? user.name : "Student"}
              </div>
              <div style={{ fontSize: 12, color: textMuted, marginTop: 2 }}>
                {currentLevel ? currentLevel.label : ""}
              </div>
            </>
          )}
        </div>
      </div>

      <div style={card}>
        <div style={{ fontSize: 14, fontWeight: 700, color: text, marginBottom: 12 }}>
          Education level
        </div>
        {editing ? (
          EDUCATION_LEVELS.map((l) => (
            <div
              key={l.id}
              onClick={() => { setLevel(l.id); setSubjects([]); }}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "12px 14px", borderRadius: 12, marginBottom: 8,
                border: level === l.id ? "2px solid #1D9E75" : "1.5px solid " + border,
                background: level === l.id ? "#E1F5EE" : bg,
                cursor: "pointer", transition: "all 0.2s",
              }}
            >
              <span style={{ fontSize: 20 }}>{l.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: text }}>{l.label}</div>
                <div style={{ fontSize: 11, color: textMuted }}>{l.grades}</div>
              </div>
              <div style={{
                width: 20, height: 20, borderRadius: "50%",
                background: level === l.id ? "#1D9E75" : "transparent",
                border: level === l.id ? "none" : "2px solid " + border,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontSize: 11, fontWeight: 700,
              }}>
                {level === l.id ? "✓" : ""}
              </div>
            </div>
          ))
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 24 }}>{currentLevel ? currentLevel.icon : "🎒"}</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: text }}>
                {currentLevel ? currentLevel.label : "Not set"}
              </div>
              <div style={{ fontSize: 12, color: textMuted }}>
                {currentLevel ? currentLevel.grades : ""}
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={card}>
        <div style={{ fontSize: 14, fontWeight: 700, color: text, marginBottom: 12 }}>
          My subjects
        </div>
        {editing ? (
          <>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
              {availableSubjects.map((subject) => {
                const selected = subjects.includes(subject);
                return (
                  <div
                    key={subject}
                    onClick={() => toggleSubject(subject)}
                    style={{
                      padding: "8px 14px", borderRadius: 20,
                      border: selected ? "2px solid " + subjectColor(subject) : "1.5px solid " + border,
                      background: selected ? subjectBg(subject) : bg,
                      color: selected ? subjectColor(subject) : textMuted,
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
                    padding: "8px 14px", borderRadius: 20,
                    display: "flex", alignItems: "center", gap: 6,
                    border: "2px solid #534AB7",
                    background: "#EEEDFE", color: "#534AB7",
                    fontSize: 13, fontWeight: 700,
                  }}
                >
                  ✓ {subject}
                  <span
                    onClick={() => setSubjects((prev) => prev.filter((s) => s !== subject))}
                    style={{ cursor: "pointer", fontSize: 12 }}
                  >
                    ✕
                  </span>
                </div>
              ))}
            </div>

            <div style={{ fontSize: 13, fontWeight: 600, color: text, marginBottom: 8 }}>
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
                  border: "1.5px solid " + border, background: bg,
                  fontSize: 13, outline: "none", color: text,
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

            <div style={{ fontSize: 12, color: "#1D9E75", fontWeight: 600, marginTop: 10 }}>
              {subjects.length} subject{subjects.length !== 1 ? "s" : ""} selected
            </div>
          </>
        ) : (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {subjects.length > 0 ? subjects.map((subject) => (
              <div
                key={subject}
                style={{
                  padding: "6px 14px", borderRadius: 20,
                  background: subjectBg(subject) || "#EEEDFE",
                  color: subjectColor(subject) || "#534AB7",
                  fontSize: 12, fontWeight: 700,
                }}
              >
                {subject}
              </div>
            )) : (
              <div style={{ fontSize: 13, color: textMuted }}>No subjects selected</div>
            )}
          </div>
        )}
      </div>

      <div style={card}>
        <div style={{ fontSize: 14, fontWeight: 700, color: text, marginBottom: 12 }}>
          Study goal
        </div>
        {editing ? (
          STUDY_GOALS.map((g) => (
            <div
              key={g.id}
              onClick={() => setGoal(g.id)}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "12px 14px", borderRadius: 12, marginBottom: 8,
                border: goal === g.id ? "2px solid #1D9E75" : "1.5px solid " + border,
                background: goal === g.id ? "#E1F5EE" : bg,
                cursor: "pointer", transition: "all 0.2s",
              }}
            >
              <span style={{ fontSize: 20 }}>{g.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: text }}>{g.label}</div>
                <div style={{ fontSize: 11, color: textMuted }}>{g.description}</div>
              </div>
              <div style={{
                width: 20, height: 20, borderRadius: "50%",
                background: goal === g.id ? "#1D9E75" : "transparent",
                border: goal === g.id ? "none" : "2px solid " + border,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontSize: 11, fontWeight: 700,
              }}>
                {goal === g.id ? "✓" : ""}
              </div>
            </div>
          ))
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 24 }}>{currentGoal ? currentGoal.icon : "📚"}</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: text }}>
                {currentGoal ? currentGoal.label : "Not set"}
              </div>
              <div style={{ fontSize: 12, color: textMuted }}>
                {currentGoal ? currentGoal.description : ""}
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={card}>
        <div style={{ fontSize: 14, fontWeight: 700, color: text, marginBottom: 12 }}>
          Appearance
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: text }}>Dark mode</div>
            <div style={{ fontSize: 12, color: textMuted }}>Switch between light and dark</div>
          </div>
          <button
            onClick={() => setDark(!dark)}
            style={{
              background: dark ? "#1D9E75" : border,
              border: "none", borderRadius: 20,
              padding: "6px 14px", cursor: "pointer", fontSize: 16,
            }}
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </div>

      {editing && (
        <button
          onClick={saveChanges}
          style={{
            width: "100%", padding: "16px", borderRadius: 14,
            background: "#1D9E75", color: "#fff", border: "none",
            fontSize: 16, fontWeight: 700, cursor: "pointer",
            marginBottom: 12,
          }}
        >
          Save changes ✓
        </button>
      )}

      <button
        onClick={onReset}
        style={{
          width: "100%", padding: "14px", borderRadius: 14,
          background: "#FCEBEB", color: "#A32D2D", border: "none",
          fontSize: 14, fontWeight: 700, cursor: "pointer",
        }}
      >
        Sign out & restart 🚪
      </button>

    </div>
  );
}