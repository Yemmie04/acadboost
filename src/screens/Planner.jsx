import { useState, useEffect } from "react";
import CountdownBadge from "../components/CountdownBadge";
import { SUBJECTS, DAYS, SAMPLE_SESSIONS, SAMPLE_EXAMS } from "../data/subjects";
import { subjectColor, subjectBg } from "../utils/colors";
import { daysUntil } from "../utils/dateHelpers";
import { saveSessions, getSessions, saveExams, getExams } from "../utils/firestore";

export default function Planner({ dark, authUser }) {
  const [sessions, setSessions] = useState([]);
  const [exams, setExams] = useState([]);
  const [selectedDay, setSelectedDay] = useState("Mon");
  const [showAddSession, setShowAddSession] = useState(false);
  const [showAddExam, setShowAddExam] = useState(false);
  const [newSession, setNewSession] = useState({ subject: "Mathematics", day: "Mon", time: "08:00", duration: 60 });
  const [newExam, setNewExam] = useState({ subject: "Mathematics", date: "", type: "Test" });
  const [nextId, setNextId] = useState(10);
  const [loading, setLoading] = useState(true);

  const surface = dark ? "#1F1F23" : "#FFFFFF";
  const surfaceAlt = dark ? "#27272A" : "#F1FAF6";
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

  const sectionTitle = {
    fontSize: 16,
    fontWeight: 700,
    color: text,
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
      const savedSessions = await getSessions(authUser.uid);
      const savedExams = await getExams(authUser.uid);
      setSessions(savedSessions.length > 0 ? savedSessions : SAMPLE_SESSIONS);
      setExams(savedExams.length > 0 ? savedExams : SAMPLE_EXAMS);
      setLoading(false);
    }
    loadData();
  }, [authUser]);

  async function toggleDone(id) {
    const updated = sessions.map((s) => (s.id === id ? { ...s, done: !s.done } : s));
    setSessions(updated);
    await saveSessions(authUser.uid, updated);
  }

  async function deleteSession(id) {
    const updated = sessions.filter((s) => s.id !== id);
    setSessions(updated);
    await saveSessions(authUser.uid, updated);
  }

  async function addSession() {
    if (!newSession.subject || !newSession.time) return;
    const updated = [...sessions, { ...newSession, id: nextId, done: false }];
    setSessions(updated);
    setNextId((n) => n + 1);
    setShowAddSession(false);
    setNewSession({ subject: "Mathematics", day: selectedDay, time: "08:00", duration: 60 });
    await saveSessions(authUser.uid, updated);
  }

  async function addExam() {
    if (!newExam.date) return;
    const updated = [...exams, { ...newExam, id: nextId }];
    setExams(updated);
    setNextId((n) => n + 1);
    setShowAddExam(false);
    setNewExam({ subject: "Mathematics", date: "", type: "Test" });
    await saveExams(authUser.uid, updated);
  }

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 0" }}>
        <div style={{ fontSize: 14, color: textMuted }}>Loading planner...</div>
      </div>
    );
  }

  return (
    <div style={{ padding: "16px 16px 80px" }}>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5, color: text }}>
          Study Planner
        </div>
        <button
          onClick={() => setShowAddSession(true)}
          style={{ background: "#1D9E75", color: "#fff", border: "none", borderRadius: 10, padding: "8px 16px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}
        >
          + Add session
        </button>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 18, overflowX: "auto", paddingBottom: 4 }}>
        {DAYS.map((d) => (
          <button
            key={d}
            onClick={() => setSelectedDay(d)}
            style={{
              flexShrink: 0, padding: "8px 14px", borderRadius: 10,
              fontWeight: 700, fontSize: 13, cursor: "pointer", border: "none",
              background: selectedDay === d ? "#1D9E75" : surface,
              color: selectedDay === d ? "#fff" : textMuted,
              boxShadow: selectedDay === d ? "none" : "0 0 0 1px " + border,
            }}
          >
            {d}
          </button>
        ))}
      </div>

      <div style={card}>
        <div style={{ fontSize: 13, color: textMuted, marginBottom: 12 }}>
          {sessions.filter((s) => s.day === selectedDay).length} session(s) on {selectedDay}
        </div>
        {sessions.filter((s) => s.day === selectedDay).length === 0 ? (
          <div style={{ textAlign: "center", padding: "24px 0", color: textMuted, fontSize: 14 }}>
            Nothing planned yet. Tap "+ Add session" to get started!
          </div>
        ) : (
          sessions
            .filter((s) => s.day === selectedDay)
            .sort((a, b) => a.time.localeCompare(b.time))
            .map((s) => (
              <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid " + border }}>
                <div style={{ width: 4, height: 48, borderRadius: 4, background: subjectColor(s.subject), flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: text }}>{s.subject}</span>
                    {s.done && (
                      <span style={{ fontSize: 11, background: "#E1F5EE", color: "#0F6E56", padding: "1px 8px", borderRadius: 20, fontWeight: 700 }}>Done</span>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: textMuted }}>{s.time} · {s.duration} min</div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button
                    onClick={() => toggleDone(s.id)}
                    style={{ background: s.done ? "#E1F5EE" : surfaceAlt, border: "none", borderRadius: 8, padding: "6px 10px", fontSize: 12, cursor: "pointer", color: s.done ? "#0F6E56" : textMuted, fontWeight: 600 }}
                  >
                    {s.done ? "✓" : "Mark done"}
                  </button>
                  <button
                    onClick={() => deleteSession(s.id)}
                    style={{ background: "#FCEBEB", border: "none", borderRadius: 8, padding: "6px 10px", fontSize: 12, cursor: "pointer", color: "#A32D2D" }}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
        )}
      </div>

      <div style={card}>
        <div style={sectionTitle}>Weekly overview</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
          {DAYS.map((d) => {
            const count = sessions.filter((s) => s.day === d).length;
            const done = sessions.filter((s) => s.day === d && s.done).length;
            return (
              <div key={d} onClick={() => setSelectedDay(d)} style={{ textAlign: "center", cursor: "pointer" }}>
                <div style={{ fontSize: 10, color: textMuted, marginBottom: 4 }}>{d}</div>
                <div style={{
                  height: Math.max(count * 14, 8), borderRadius: 4,
                  background: count === 0 ? border : done === count && count > 0 ? "#1D9E75" : "#E1F5EE",
                  minHeight: 8, transition: "all 0.3s",
                }} />
                {count > 0 && <div style={{ fontSize: 10, color: textMuted, marginTop: 3 }}>{count}</div>}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <div style={sectionTitle}>Upcoming exams</div>
        <button
          onClick={() => setShowAddExam(true)}
          style={{ background: "transparent", color: "#1D9E75", border: "1.5px solid #1D9E75", borderRadius: 8, padding: "5px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}
        >
          + Add exam
        </button>
      </div>

      {exams.map((e) => {
        const days = daysUntil(e.date);
        return (
          <div key={e.id} style={{ ...card, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0, background: subjectBg(e.subject), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
              📋
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: text }}>{e.subject}</div>
              <div style={{ fontSize: 12, color: textMuted }}>{e.type} · {e.date}</div>
            </div>
            <CountdownBadge days={days} />
          </div>
        );
      })}

      {showAddSession && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "flex-end", zIndex: 200 }}>
          <div style={{ background: surface, borderRadius: "20px 20px 0 0", padding: 24, width: "100%" }}>
            <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 16, color: text }}>Add study session</div>
            <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Subject</div>
            <select value={newSession.subject} onChange={(e) => setNewSession({ ...newSession, subject: e.target.value })} style={selectStyle}>
              {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
            </select>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div>
                <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Day</div>
                <select value={newSession.day} onChange={(e) => setNewSession({ ...newSession, day: e.target.value })} style={selectStyle}>
                  {DAYS.map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Time</div>
                <input type="time" value={newSession.time} onChange={(e) => setNewSession({ ...newSession, time: e.target.value })} style={inputStyle} />
              </div>
            </div>
            <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Duration</div>
            <select value={newSession.duration} onChange={(e) => setNewSession({ ...newSession, duration: Number(e.target.value) })} style={selectStyle}>
              {[30, 45, 60, 90, 120].map((d) => <option key={d} value={d}>{d} min</option>)}
            </select>
            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <button onClick={() => setShowAddSession(false)} style={{ ...btnGhost, flex: 1 }}>Cancel</button>
              <button onClick={addSession} style={{ ...btnPrimary, flex: 1 }}>Add session</button>
            </div>
          </div>
        </div>
      )}

      {showAddExam && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "flex-end", zIndex: 200 }}>
          <div style={{ background: surface, borderRadius: "20px 20px 0 0", padding: 24, width: "100%" }}>
            <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 16, color: text }}>Add exam / test</div>
            <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Subject</div>
            <select value={newExam.subject} onChange={(e) => setNewExam({ ...newExam, subject: e.target.value })} style={selectStyle}>
              {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
            </select>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div>
                <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Date</div>
                <input type="date" value={newExam.date} onChange={(e) => setNewExam({ ...newExam, date: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Type</div>
                <select value={newExam.type} onChange={(e) => setNewExam({ ...newExam, type: e.target.value })} style={selectStyle}>
                  <option>Test</option>
                  <option>Final Exam</option>
                  <option>Assignment</option>
                  <option>Presentation</option>
                </select>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <button onClick={() => setShowAddExam(false)} style={{ ...btnGhost, flex: 1 }}>Cancel</button>
              <button onClick={addExam} style={{ ...btnPrimary, flex: 1 }}>Add exam</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}