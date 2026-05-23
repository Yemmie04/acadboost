import { useState, useEffect } from "react";

const COLORS = {
  primary: "#1D9E75",
  primaryDark: "#0F6E56",
  primaryLight: "#E1F5EE",
  accent: "#F59E0B",
  accentLight: "#FEF3C7",
};

const SUBJECTS = ["Mathematics", "Computer Science", "Biology", "English", "Physics", "Chemistry", "Economics", "Accounting"];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const SAMPLE_SESSIONS = [
  { id: 1, subject: "Computer Science", day: "Mon", time: "07:00", duration: 60, done: true },
  { id: 2, subject: "Mathematics", day: "Mon", time: "09:00", duration: 90, done: false },
  { id: 3, subject: "Biology", day: "Tue", time: "08:00", duration: 60, done: false },
  { id: 4, subject: "English", day: "Wed", time: "07:30", duration: 45, done: false },
  { id: 5, subject: "Computer Science", day: "Thu", time: "10:00", duration: 120, done: false },
  { id: 6, subject: "Mathematics", day: "Fri", time: "08:00", duration: 60, done: false },
];

const SAMPLE_EXAMS = [
  { id: 1, subject: "Computer Science", date: "2026-06-10", type: "Final Exam" },
  { id: 2, subject: "Mathematics", date: "2026-06-14", type: "Test" },
  { id: 3, subject: "Biology", date: "2026-06-20", type: "Final Exam" },
];

const GRADES = [
  { subject: "Computer Science", score: 78, total: 100 },
  { subject: "Mathematics", score: 65, total: 100 },
  { subject: "Biology", score: 82, total: 100 },
  { subject: "English", score: 74, total: 100 },
];

function daysUntil(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
}

function subjectColor(subject) {
  const map = {
    "Computer Science": "#534AB7",
    "Mathematics": "#1D9E75",
    "Biology": "#D85A30",
    "English": "#185FA5",
    "Physics": "#993556",
    "Chemistry": "#BA7517",
    "Economics": "#639922",
    "Accounting": "#888780",
  };
  return map[subject] || "#888780";
}

function subjectBg(subject) {
  const map = {
    "Computer Science": "#EEEDFE",
    "Mathematics": "#E1F5EE",
    "Biology": "#FAECE7",
    "English": "#E6F1FB",
    "Physics": "#FBEAF0",
    "Chemistry": "#FAEEDA",
    "Economics": "#EAF3DE",
    "Accounting": "#F1EFE8",
  };
  return map[subject] || "#F1EFE8";
}

function ScoreBar({ score, total }) {
  const pct = Math.round((score / total) * 100);
  const color = pct >= 70 ? "#1D9E75" : pct >= 50 ? "#F59E0B" : "#E24B4A";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ flex: 1, height: 6, background: "#F1EFE8", borderRadius: 4 }}>
        <div style={{ width: `${pct}%`, height: 6, background: color, borderRadius: 4, transition: "width 0.6s ease" }} />
      </div>
      <span style={{ fontSize: 13, fontWeight: 600, color, minWidth: 36, textAlign: "right" }}>{pct}%</span>
    </div>
  );
}

function Avatar({ name }) {
  const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div style={{
      width: 38, height: 38, borderRadius: "50%",
      background: COLORS.primary, color: "#fff",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 14, fontWeight: 700, flexShrink: 0
    }}>{initials}</div>
  );
}

function CountdownBadge({ days }) {
  const bg = days <= 7 ? "#FCEBEB" : days <= 14 ? "#FAEEDA" : "#E1F5EE";
  const color = days <= 7 ? "#A32D2D" : days <= 14 ? "#633806" : "#0F6E56";
  return (
    <span style={{ background: bg, color, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>
      {days <= 0 ? "Today!" : `${days}d left`}
    </span>
  );
}

export default function AcademicApp() {
  const [dark, setDark] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sessions, setSessions] = useState(SAMPLE_SESSIONS);
  const [exams, setExams] = useState(SAMPLE_EXAMS);
  const [selectedDay, setSelectedDay] = useState("Mon");
  const [showAddSession, setShowAddSession] = useState(false);
  const [showAddExam, setShowAddExam] = useState(false);
  const [newSession, setNewSession] = useState({ subject: "Mathematics", day: "Mon", time: "08:00", duration: 60 });
  const [newExam, setNewExam] = useState({ subject: "Mathematics", date: "", type: "Test" });
  const [nextId, setNextId] = useState(10);

  const bg = dark ? "#18181B" : "#F8FAF9";
  const surface = dark ? "#1F1F23" : "#FFFFFF";
  const surfaceAlt = dark ? "#27272A" : "#F1FAF6";
  const text = dark ? "#F4F4F5" : "#18181B";
  const textMuted = dark ? "#A1A1AA" : "#6B7280";
  const border = dark ? "#3F3F46" : "#E5E7EB";

  const todaySessions = sessions.filter(s => s.day === selectedDay);
  const completedToday = todaySessions.filter(s => s.done).length;
  const totalMinutes = sessions.reduce((a, s) => a + s.duration, 0);
  const doneMinutes = sessions.filter(s => s.done).reduce((a, s) => a + s.duration, 0);
  const nextExam = exams.map(e => ({ ...e, days: daysUntil(e.date) })).sort((a, b) => a.days - b.days)[0];

  function toggleDone(id) {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, done: !s.done } : s));
  }

  function addSession() {
    if (!newSession.subject || !newSession.time) return;
    setSessions(prev => [...prev, { ...newSession, id: nextId, done: false }]);
    setNextId(n => n + 1);
    setShowAddSession(false);
    setNewSession({ subject: "Mathematics", day: selectedDay, time: "08:00", duration: 60 });
  }

  function deleteSession(id) {
    setSessions(prev => prev.filter(s => s.id !== id));
  }

  function addExam() {
    if (!newExam.date) return;
    setExams(prev => [...prev, { ...newExam, id: nextId }]);
    setNextId(n => n + 1);
    setShowAddExam(false);
    setNewExam({ subject: "Mathematics", date: "", type: "Test" });
  }

  const styles = {
    app: {
      minHeight: "100vh", background: bg, color: text,
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      transition: "background 0.3s, color 0.3s",
    },
    topbar: {
      background: surface, borderBottom: `1px solid ${border}`,
      padding: "0 20px", height: 60,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 100,
    },
    logo: {
      display: "flex", alignItems: "center", gap: 8,
      fontWeight: 800, fontSize: 18, color: COLORS.primary, letterSpacing: -0.5
    },
    logoIcon: {
      width: 32, height: 32, background: COLORS.primary, borderRadius: 8,
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
    },
    nav: {
      background: surface, borderTop: `1px solid ${border}`,
      display: "flex", justifyContent: "space-around", padding: "8px 0",
      position: "sticky", bottom: 0, zIndex: 100,
    },
    navItem: (active) => ({
      display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
      padding: "6px 16px", borderRadius: 12, cursor: "pointer",
      color: active ? COLORS.primary : textMuted,
      background: active ? COLORS.primaryLight : "transparent",
      fontSize: 10, fontWeight: active ? 700 : 400,
      transition: "all 0.15s", border: "none",
      userSelect: "none",
    }),
    card: {
      background: surface, borderRadius: 16, border: `1px solid ${border}`,
      padding: "16px 18px", marginBottom: 14,
    },
    sectionTitle: {
      fontSize: 16, fontWeight: 700, color: text, marginBottom: 14,
    },
    pill: (subject) => ({
      display: "inline-block", fontSize: 11, fontWeight: 600,
      padding: "3px 10px", borderRadius: 20,
      background: subjectBg(subject), color: subjectColor(subject),
    }),
    input: {
      width: "100%", padding: "10px 12px", borderRadius: 10,
      border: `1.5px solid ${border}`, background: bg,
      color: text, fontSize: 14, outline: "none",
      marginBottom: 10,
    },
    select: {
      width: "100%", padding: "10px 12px", borderRadius: 10,
      border: `1.5px solid ${border}`, background: bg,
      color: text, fontSize: 14, marginBottom: 10,
    },
    btn: (variant = "primary") => ({
      padding: "10px 20px", borderRadius: 10, fontWeight: 700,
      fontSize: 14, cursor: "pointer", border: "none",
      background: variant === "primary" ? COLORS.primary : "transparent",
      color: variant === "primary" ? "#fff" : textMuted,
      border: variant === "ghost" ? `1.5px solid ${border}` : "none",
      transition: "opacity 0.15s",
    }),
  };

  const DashboardView = () => (
    <div style={{ padding: "16px 16px 80px" }}>
      {/* Greeting */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <Avatar name="Adegoke Enoch" />
        <div>
          <div style={{ fontSize: 13, color: textMuted }}>Good morning 👋</div>
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.5 }}>Adegoke Enoch</div>
        </div>
        <button onClick={() => setDark(!dark)} style={{
          marginLeft: "auto", background: surfaceAlt, border: "none",
          borderRadius: 20, padding: "6px 14px", cursor: "pointer", fontSize: 16
        }}>{dark ? "☀️" : "🌙"}</button>
      </div>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
        <div style={{ ...styles.card, background: COLORS.primary, border: "none", padding: "14px 16px" }}>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginBottom: 4 }}>Study streak</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#fff" }}>5 🔥</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>days in a row</div>
        </div>
        <div style={{ ...styles.card, padding: "14px 16px" }}>
          <div style={{ fontSize: 11, color: textMuted, marginBottom: 4 }}>This week</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: text }}>{Math.round(totalMinutes / 60)}h</div>
          <div style={{ fontSize: 11, color: textMuted }}>planned study</div>
        </div>
      </div>

      {/* Next exam countdown */}
      {nextExam && (
        <div style={{ ...styles.card, display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: subjectBg(nextExam.subject),
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0
          }}>📅</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: textMuted, marginBottom: 2 }}>Next exam</div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>{nextExam.subject}</div>
            <div style={{ fontSize: 12, color: textMuted }}>{nextExam.type}</div>
          </div>
          <CountdownBadge days={nextExam.days} />
        </div>
      )}

      {/* Today's sessions */}
      <div style={styles.card}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <div style={styles.sectionTitle}>Today's sessions</div>
          <span style={{ fontSize: 12, color: textMuted }}>{completedToday}/{todaySessions.length} done</span>
        </div>
        {todaySessions.length === 0 ? (
          <div style={{ textAlign: "center", padding: "20px 0", color: textMuted, fontSize: 13 }}>
            No sessions for Monday. Add one in the planner!
          </div>
        ) : todaySessions.map(s => (
          <div key={s.id} style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "10px 0", borderBottom: `1px solid ${border}`,
          }}>
            <button onClick={() => toggleDone(s.id)} style={{
              width: 22, height: 22, borderRadius: 6, border: `2px solid ${s.done ? COLORS.primary : border}`,
              background: s.done ? COLORS.primary : "transparent", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              color: "#fff", fontSize: 12, fontWeight: 700,
            }}>{s.done ? "✓" : ""}</button>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, textDecoration: s.done ? "line-through" : "none", color: s.done ? textMuted : text }}>{s.subject}</div>
              <div style={{ fontSize: 12, color: textMuted }}>{s.time} · {s.duration} min</div>
            </div>
            <span style={styles.pill(s.subject)}>{s.subject.split(" ")[0]}</span>
          </div>
        ))}
      </div>

      {/* Grades snapshot */}
      <div style={styles.card}>
        <div style={styles.sectionTitle}>Grade snapshot</div>
        {GRADES.map(g => (
          <div key={g.subject} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{g.subject}</span>
              <span style={{ fontSize: 13, color: textMuted }}>{g.score}/{g.total}</span>
            </div>
            <ScoreBar score={g.score} total={g.total} />
          </div>
        ))}
      </div>
    </div>
  );

  const PlannerView = () => (
    <div style={{ padding: "16px 16px 80px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5 }}>Study Planner</div>
        <button onClick={() => setShowAddSession(true)} style={{
          background: COLORS.primary, color: "#fff", border: "none",
          borderRadius: 10, padding: "8px 16px", fontSize: 13, fontWeight: 700, cursor: "pointer"
        }}>+ Add session</button>
      </div>

      {/* Day selector */}
      <div style={{ display: "flex", gap: 8, marginBottom: 18, overflowX: "auto", paddingBottom: 4 }}>
        {DAYS.map(d => (
          <button key={d} onClick={() => setSelectedDay(d)} style={{
            flexShrink: 0, padding: "8px 14px", borderRadius: 10, fontWeight: 700,
            fontSize: 13, cursor: "pointer", border: "none",
            background: selectedDay === d ? COLORS.primary : surface,
            color: selectedDay === d ? "#fff" : textMuted,
            boxShadow: selectedDay === d ? "none" : `0 0 0 1px ${border}`,
          }}>{d}</button>
        ))}
      </div>

      {/* Sessions for selected day */}
      <div style={styles.card}>
        <div style={{ fontSize: 13, color: textMuted, marginBottom: 12 }}>
          {sessions.filter(s => s.day === selectedDay).length} session(s) on {selectedDay}
        </div>
        {sessions.filter(s => s.day === selectedDay).length === 0 ? (
          <div style={{ textAlign: "center", padding: "24px 0", color: textMuted, fontSize: 14 }}>
            Nothing planned yet. Tap "+ Add session" to get started!
          </div>
        ) : sessions.filter(s => s.day === selectedDay).sort((a, b) => a.time.localeCompare(b.time)).map(s => (
          <div key={s.id} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "12px 0",
            borderBottom: `1px solid ${border}`,
          }}>
            <div style={{
              width: 4, height: 48, borderRadius: 4,
              background: subjectColor(s.subject), flexShrink: 0
            }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                <span style={{ fontSize: 15, fontWeight: 700 }}>{s.subject}</span>
                {s.done && <span style={{ fontSize: 11, background: "#E1F5EE", color: "#0F6E56", padding: "1px 8px", borderRadius: 20, fontWeight: 700 }}>Done</span>}
              </div>
              <div style={{ fontSize: 12, color: textMuted }}>{s.time} · {s.duration} min · {Math.round(s.duration / 60 * 10) / 10}h</div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button onClick={() => toggleDone(s.id)} style={{
                background: s.done ? "#E1F5EE" : surfaceAlt, border: "none",
                borderRadius: 8, padding: "6px 10px", fontSize: 12, cursor: "pointer",
                color: s.done ? COLORS.primaryDark : textMuted, fontWeight: 600
              }}>{s.done ? "✓" : "Mark done"}</button>
              <button onClick={() => deleteSession(s.id)} style={{
                background: "#FCEBEB", border: "none", borderRadius: 8,
                padding: "6px 10px", fontSize: 12, cursor: "pointer", color: "#A32D2D",
              }}>✕</button>
            </div>
          </div>
        ))}
      </div>

      {/* Weekly overview */}
      <div style={styles.card}>
        <div style={styles.sectionTitle}>Weekly overview</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
          {DAYS.map(d => {
            const count = sessions.filter(s => s.day === d).length;
            const done = sessions.filter(s => s.day === d && s.done).length;
            return (
              <div key={d} onClick={() => setSelectedDay(d)} style={{ textAlign: "center", cursor: "pointer" }}>
                <div style={{ fontSize: 10, color: textMuted, marginBottom: 4 }}>{d}</div>
                <div style={{
                  height: Math.max(count * 14, 8), borderRadius: 4,
                  background: count === 0 ? border : done === count && count > 0 ? COLORS.primary : COLORS.primaryLight,
                  minHeight: 8, transition: "all 0.3s"
                }} />
                {count > 0 && <div style={{ fontSize: 10, color: textMuted, marginTop: 3 }}>{count}</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Exams */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <div style={styles.sectionTitle}>Upcoming exams</div>
        <button onClick={() => setShowAddExam(true)} style={{
          background: "transparent", color: COLORS.primary, border: `1.5px solid ${COLORS.primary}`,
          borderRadius: 8, padding: "5px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer"
        }}>+ Add exam</button>
      </div>
      {exams.map(e => {
        const days = daysUntil(e.date);
        return (
          <div key={e.id} style={{ ...styles.card, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12, flexShrink: 0,
              background: subjectBg(e.subject),
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22
            }}>📋</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{e.subject}</div>
              <div style={{ fontSize: 12, color: textMuted }}>{e.type} · {e.date}</div>
            </div>
            <CountdownBadge days={days} />
          </div>
        );
      })}
    </div>
  );

  // Add Session Modal
  const AddSessionModal = () => (
    <div style={{
      position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)",
      display: "flex", alignItems: "flex-end", zIndex: 200
    }}>
      <div style={{
        background: surface, borderRadius: "20px 20px 0 0",
        padding: 24, width: "100%",
      }}>
        <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 16 }}>Add study session</div>
        <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Subject</div>
        <select value={newSession.subject} onChange={e => setNewSession({ ...newSession, subject: e.target.value })} style={styles.select}>
          {SUBJECTS.map(s => <option key={s}>{s}</option>)}
        </select>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Day</div>
            <select value={newSession.day} onChange={e => setNewSession({ ...newSession, day: e.target.value })} style={styles.select}>
              {DAYS.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Time</div>
            <input type="time" value={newSession.time} onChange={e => setNewSession({ ...newSession, time: e.target.value })} style={styles.input} />
          </div>
        </div>
        <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Duration (minutes)</div>
        <select value={newSession.duration} onChange={e => setNewSession({ ...newSession, duration: Number(e.target.value) })} style={styles.select}>
          {[30, 45, 60, 90, 120].map(d => <option key={d} value={d}>{d} min</option>)}
        </select>
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <button onClick={() => setShowAddSession(false)} style={{ ...styles.btn("ghost"), flex: 1 }}>Cancel</button>
          <button onClick={addSession} style={{ ...styles.btn("primary"), flex: 1 }}>Add session</button>
        </div>
      </div>
    </div>
  );

  // Add Exam Modal
  const AddExamModal = () => (
    <div style={{
      position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)",
      display: "flex", alignItems: "flex-end", zIndex: 200
    }}>
      <div style={{ background: surface, borderRadius: "20px 20px 0 0", padding: 24, width: "100%" }}>
        <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 16 }}>Add exam / test</div>
        <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Subject</div>
        <select value={newExam.subject} onChange={e => setNewExam({ ...newExam, subject: e.target.value })} style={styles.select}>
          {SUBJECTS.map(s => <option key={s}>{s}</option>)}
        </select>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Date</div>
            <input type="date" value={newExam.date} onChange={e => setNewExam({ ...newExam, date: e.target.value })} style={styles.input} />
          </div>
          <div>
            <div style={{ fontSize: 13, color: textMuted, marginBottom: 6 }}>Type</div>
            <select value={newExam.type} onChange={e => setNewExam({ ...newExam, type: e.target.value })} style={styles.select}>
              <option>Test</option>
              <option>Final Exam</option>
              <option>Assignment</option>
              <option>Presentation</option>
            </select>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <button onClick={() => setShowAddExam(false)} style={{ ...styles.btn("ghost"), flex: 1 }}>Cancel</button>
          <button onClick={addExam} style={{ ...styles.btn("primary"), flex: 1 }}>Add exam</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ ...styles.app, position: "relative", maxWidth: 430, margin: "0 auto" }}>
      {/* Top bar */}
      <div style={styles.topbar}>
        <div style={styles.logo}>
          <div style={styles.logoIcon}>
            <span style={{ color: "#fff", fontWeight: 900, fontSize: 14 }}>A</span>
          </div>
          AcadBoost
        </div>
        <div style={{ fontSize: 12, color: textMuted }}>
          {activeTab === "dashboard" ? "Home" : "Planner"}
        </div>
        <div style={{ width: 70 }} />
      </div>

      {/* Content */}
      <div style={{ overflowY: "auto" }}>
        {activeTab === "dashboard" && <DashboardView />}
        {activeTab === "planner" && <PlannerView />}
      </div>

      {/* Bottom nav */}
      <div style={styles.nav}>
        <button style={styles.navItem(activeTab === "dashboard")} onClick={() => setActiveTab("dashboard")}>
          <span style={{ fontSize: 20 }}>🏠</span>
          Dashboard
        </button>
        <button style={styles.navItem(activeTab === "planner")} onClick={() => setActiveTab("planner")}>
          <span style={{ fontSize: 20 }}>📅</span>
          Planner
        </button>
        <button style={styles.navItem(false)} onClick={() => {}}>
          <span style={{ fontSize: 20 }}>📊</span>
          Grades
        </button>
        <button style={styles.navItem(false)} onClick={() => {}}>
          <span style={{ fontSize: 20 }}>❓</span>
          Quizzes
        </button>
      </div>

      {/* Modals */}
      {showAddSession && <AddSessionModal />}
      {showAddExam && <AddExamModal />}
    </div>
  );
}