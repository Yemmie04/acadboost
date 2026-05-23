export default function Avatar({ name }) {
    const initials = name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  
    return (
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: "50%",
          background: "#1D9E75",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {initials}
      </div>
    );
  }