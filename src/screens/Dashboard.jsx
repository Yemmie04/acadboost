import Avatar from "../components/Avatar";
import ScoreBar from "../components/ScoreBar";
import CountdownBadge from "../components/CountdownBadge";
import { GRADES, SAMPLE_SESSIONS, SAMPLE_EXAMS } from "../data/subjects";
import { subjectBg, subjectColor } from "../utils/colors";
import { daysUntil } from "../utils/dateHelpers";

export default function Dashboard({ dark, setDark, user }) {
  const bg = dark ? "#18181B" : "#F8FAF9";
  const surface = dark ? "#1F1F23" : "#FFFFFF";
  const text = dark ? "#F4F4F5" : "#18181B";
  const textMuted = dark ? "#A1A1AA" : "#6B7280";
  const border = dark ? "#3F3F46" : "#E5E7EB";

  const name = user ? user.name : "Student";

  const todaySessions = SAMPLE_SESSIONS.filter((s) => s.day === "Mon");
  const completedToday = todaySessions.filter((s) => s.done).length;
  const totalMinutes = SAMPLE_SESSIONS.reduce((a, s) => a + s.duration, 0);
  const nextExam = SAMPLE_EXAMS.map((e) => ({
    ...e,
    days: daysUntil(e.date),
  })).sort((a, b) => a.days - b.days)[0];

  const styles = {
    card: {
      background: surface,
      borderRadius: 16,
      border: "1px solid " + border,
      padding: "16px 18px",
      marginBottom: 14,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: 700,
      color: text,
      marginBottom: 14,
    },
    pill: (subject) => ({
      display: "inline-block",
      fontSize: 11,
      fontWeight: 600,
      padding: "3px 10px",
      borderRadius: 20,
      background: subjectBg(subject),
      color: subjectColor(subject),
    }),
  };

  return (
    <div style={{ padding: "16px 16px 80px" }}>

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <Avatar name={name} />
        <div>
          <div style={{ fontSize: 13, color: textMuted }}>Good morning 👋</div>
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.5, color: text }}>
            {name}
          </div>
        </div>
        <button
          onClick={() => setDark(!dark)}
          style={{
            marginLeft: "auto",
            background: dark ? "#27272A" : "#F1FAF6",
            border: "none", borderRadius: 20,
            padding: "6px 14px", cursor: "pointer", fontSize: 16,
          }}
        >
          {dark ? "☀️" : "🌙"}
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
        <div style={{ ...styles.card, background: "#1D9E75", border: "none", padding: "14px 16px" }}>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginBottom: 4 }}>Study streak</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#fff" }}>5 🔥</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>days in a row</div>
        </div>
        <div style={{ ...styles.card, padding: "14px 16px" }}>
          <div style={{ fontSize: 11, color: textMuted, marginBottom: 4 }}>This week</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: text }}>
            {Math.round(totalMinutes / 60)}h
          </div>
          <div style={{ fontSize: 11, color: textMuted }}>planned study</div>
        </div>
      </div>

      {nextExam && (
        <div style={{ ...styles.card, display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: subjectBg(nextExam.subject),
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22, flexShrink: 0,
          }}>📅</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: textMuted, marginBottom: 2 }}>Next exam</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: text }}>{nextExam.subject}</div>
            <div style={{ fontSize: 12, color: textMuted }}>{nextExam.type}</div>
          </div>
          <CountdownBadge days={nextExam.days} />
        </div>
      )}

      <div style={styles.card}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <div style={styles.sectionTitle}>Today's sessions</div>
          <span style={{ fontSize: 12, color: textMuted }}>
            {completedToday}/{todaySessions.length} done
          </span>
        </div>
        {todaySessions.length === 0 ? (
          <div style={{ textAlign: "center", padding: "20px 0", color: textMuted, fontSize: 13 }}>
            No sessions for today. Add one in the planner!
          </div>
        ) : (
          todaySessions.map((s) => (
            <div key={s.id} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "10px 0", borderBottom: "1px solid " + border,
            }}>
              <div style={{
                width: 22, height: 22, borderRadius: 6,
                border: "2px solid " + (s.done ? "#1D9E75" : border),
                background: s.done ? "#1D9E75" : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontSize: 12, fontWeight: 700,
              }}>
                {s.done ? "✓" : ""}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: 14, fontWeight: 600,
                  textDecoration: s.done ? "line-through" : "none",
                  color: s.done ? textMuted : text,
                }}>
                  {s.subject}
                </div>
                <div style={{ fontSize: 12, color: textMuted }}>
                  {s.time} · {s.duration} min
                </div>
              </div>
              <span style={styles.pill(s.subject)}>{s.subject.split(" ")[0]}</span>
            </div>
          ))
        )}
      </div>

      <div style={styles.card}>
        <div style={styles.sectionTitle}>Grade snapshot</div>
        {GRADES.map((g) => (
          <div key={g.subject} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: text }}>{g.subject}</span>
              <span style={{ fontSize: 13, color: textMuted }}>{g.score}/{g.total}</span>
            </div>
            <ScoreBar score={g.score} total={g.total} />
          </div>
        ))}
      </div>
    </div>
  );
}