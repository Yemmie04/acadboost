export default function ScoreBar({ score, total }) {
    const pct = Math.round((score / total) * 100);
    const color = pct >= 70 ? "#1D9E75" : pct >= 50 ? "#F59E0B" : "#E24B4A";
  
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            flex: 1,
            height: 6,
            background: "#F1EFE8",
            borderRadius: 4,
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: 6,
              background: color,
              borderRadius: 4,
              transition: "width 0.6s ease",
            }}
          />
        </div>
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color,
            minWidth: 36,
            textAlign: "right",
          }}
        >
          {pct}%
        </span>
      </div>
    );
  }