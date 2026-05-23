import { useState, useEffect } from "react";
import ScoreBar from "../components/ScoreBar";
import { SUBJECTS } from "../data/subjects";
import { INITIAL_GRADES, GRADE_TYPES, getGradeLabel, getAverage } from "../data/grades";
import { subjectBg, subjectColor } from "../utils/colors";
import { saveGrades, getGrades } from "../utils/firestore";

export default function Grades({ dark, authUser }) {
  const [grades, setGrades] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newGrade, setNewGrade] = useState({ subject: "Mathematics", score: "", total: 100, type: "Test", date: "" });
  const [nextId, setNextId] = useState(10);
  const [loading, setLoading] = useState(true);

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

  const selectStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 10,
    border: "1.5px solid " + border,
    background: bg,
    color: text,
    fontSize: 14,
    marginBottom: 10,
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 10,
    border: "1.5px solid " + border,
    background: bg,
    color: text,
    fontSize: 14,
    outline: "none",
    marginBottom: 10,
    boxSizing: "border-box",
  };

  const btnPrimary = {
    padding: "10px 20px",
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    background: "#1D9E75",
    color: "#fff",
    border: "none",
  };

  const btnGhost = {
    padding: "10px 20px",
    borderRadius: 10,
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    background: "transparent",
    color: textMuted,
    border: "1.5px solid " + border,
  };

  useEffect(() => {
    async function loadData() {
      if (!authUser) return;
      setLoading(true);
      const savedGrades = await getGrades(authUser.uid);
      setGrades(savedGrades.length > 0 ? savedGrades : INITIAL_GRADES);
      setLoading(false);
    }
    loadData();
  }, [authUser]);

  async function addGrade() {
    if (!newGrade.score || !newGrade.date) return;
    const updated = [...grades, { ...newGrade, id: nextId, score: Number(newGrade.score) }];
    setGrades(updated);
    setNextId((n) => n + 1);
    setShowAdd(false);
    setNewGrade({ subject: "Mathematics", score: "", total: 100, type: "Test", date: "" });
    await saveGrades(authUser.uid, updated);
  }

  async function deleteGrade(id) {
    const updated = grades.filter((g) => g.id !== id);
    setGrades(updated);
    await saveGrades(authUser.uid, updated);
  }

  const average = getAverage(grades);
  const averageLabel = getGradeLabel(average);

  const bySubject = SUBJECTS.map((subject) => {
    const subjectGrades = grades.filter((g) => g.subject === subject);
    if (subjectGrades.length === 0) return null;
    const avg = getAverage(subjectGrades);
    return { subject, grades: subjectGrades, avg };
  }).filter(Boolean);

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 0" }}>
        <div style={{ fontSize: 14, color: textMuted }}>Loading grades...</div>
      </div>
    );
  }

  return (
    <div style={{ padding: "16px 16px 80px" }}>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5, color: text }}>Grades</div>
        <button
          onClick={() => setShowAdd(true)}
          style={{ background: "#1D9E75", color: "#fff", border: "none", borderRadius: 10, padding: "8px 16px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}
        >
          + Add grade
        </button>
      </div>

      <div style={{
        ...card,
        background: averageLabel.color,
        border: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", marginBottom: 4 }}>Overall average</div>
          <div style={{ fontSize: 36, fontWeight: 800, color: "#fff" }}>{average}%</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)" }}>
            across {grades.length} recorded grade{grades.length !== 1 ? "s" : ""}
          </div>
        </div>
        <div style={{
          width: 64, height: 64, borderRadius: "50%",
          background: "rgba(255,255,255,0.2)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28,
        }}>
          {average >= 70 ? "🎯" : average >= 50 ? "📈" : "💪"}
        </div>
      </div>

      {bySubject.map(({ subject, grades: subGrades, avg }) => {
        const label = getGradeLabel(avg);
        return (
          <div key={subject} style={card}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: subjectColor(subject), flexShrink: 0 }} />
              <div style={{ flex: 1, fontSize: 15, fontWeight: 700, color: text }}>{subject}</div>
              <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, background: label.bg, color: label.color }}>
                {avg}% · {label.label}
              </span>
            </div>
            <div style={{ marginBottom: 14 }}>
              <ScoreBar score={avg} total={100} />
            </div>
            {subGrades.map((g) => {
              const pct = Math.round((g.score / g.total) * 100);
              const gl = getGradeLabel(pct);
              return (
                <div key={g.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderTop: "1px solid " + border }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                    background: subjectBg(subject),
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, fontWeight: 800, color: subjectColor(subject),
                  }}>
                    {pct}%
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: text }}>{g.type}</div>
                    <div style={{ fontSize: 11, color: textMuted }}>{g.score}/{g.total} · {g.date}</div>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: gl.bg, color: gl.color }}>
                    {gl.label}
                  </span>
                  <button
                    onClick={() => deleteGrade(g.id)}
                    style={{ background: "#FCEBEB", border: "none", borderRadius: 8, padding: "6px 8px", fontSize: 11, cursor: "pointer", color: "#A32D2D" }}
                  >
                    ✕
                  </button>
                </div>
              );
            })}
          </div>
        );
      })}

      {bySubject.length === 0 && (
        <div style={{ textAlign: "center", padding: "40px 20px", color: textMuted, fontSize: 14 }}>
          No grades recorded yet. Tap "+ Add grade" to get started!
        </div>
      )}

      {showAdd && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "flex-end", zIndex: 200 }}>
          <div style={{ background: surface, borderRadius: "20px 20px 0 0", padding: 24, width: "100%" }}>
            <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 16, color: text }}>Add a grade</div>
            <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Subject</div>
            <select value={newGrade.subject} onChange={(e) => setNewGrade({ ...newGrade, subject: e.target.value })} style={selectStyle}>
              {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
            </select>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div>
                <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Score</div>
                <input type="number" placeholder="e.g. 75" value={newGrade.score} onChange={(e) => setNewGrade({ ...newGrade, score: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Total marks</div>
                <input type="number" placeholder="e.g. 100" value={newGrade.total} onChange={(e) => setNewGrade({ ...newGrade, total: Number(e.target.value) })} style={inputStyle} />
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div>
                <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Type</div>
                <select value={newGrade.type} onChange={(e) => setNewGrade({ ...newGrade, type: e.target.value })} style={selectStyle}>
                  {GRADE_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Date</div>
                <input type="date" value={newGrade.date} onChange={(e) => setNewGrade({ ...newGrade, date: e.target.value })} style={inputStyle} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <button onClick={() => setShowAdd(false)} style={{ ...btnGhost, flex: 1 }}>Cancel</button>
              <button onClick={addGrade} style={{ ...btnPrimary, flex: 1 }}>Add grade</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}