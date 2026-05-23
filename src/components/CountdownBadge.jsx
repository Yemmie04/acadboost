export default function CountdownBadge({ days }) {
    const bg = days <= 7 ? "#FCEBEB" : days <= 14 ? "#FAEEDA" : "#E1F5EE";
    const color = days <= 7 ? "#A32D2D" : days <= 14 ? "#633806" : "#0F6E56";
  
    return (
      <span
        style={{
          background: bg,
          color,
          fontSize: 11,
          fontWeight: 700,
          padding: "3px 10px",
          borderRadius: 20,
        }}
      >
        {days <= 0 ? "Today!" : `${days}d left`}
      </span>
    );
  }