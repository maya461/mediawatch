// Visual left ←→ right bias indicator with a sliding needle

export default function BiasIndicator({ biasLabel, biasScore }) {
  // Map label to needle position (0 = far left, 50 = center, 100 = far right)
  const getPosition = () => {
    if (biasLabel === "Neutral") return 50;
    if (biasLabel === "Negative framing") return 50 - (biasScore / 2);
    if (biasLabel === "Positive framing") return 50 + (biasScore / 2);
    return 50;
  };

  const position = Math.min(Math.max(getPosition(), 5), 95); // clamp from 5 to 95 percent

  const getColor = () => {
    if (biasLabel === "Neutral") return "var(--green)";
    if (biasLabel === "Negative framing") return "var(--orange)";
    return "var(--blue)";
  };

  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: "6px",
      padding: "1.25rem",
    }}>
      {/* Title */}
      <div style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.65rem",
        color: "var(--text-muted)",
        letterSpacing: "0.08em",
        marginBottom: "1.1rem",
      }}>
        NARRATIVE FRAMING
      </div>

      {/* Label + score */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "1rem" }}>
        <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", color: getColor() }}>
          {biasLabel}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)" }}>
          {biasScore}%
        </span>
      </div>

      {/* Slider track */}
      <div style={{ position: "relative", marginBottom: "0.5rem" }}>
        {/* Track background gradient */}
        <div style={{
          height: "6px",
          borderRadius: "3px",
          background: "linear-gradient(to right, var(--orange), var(--border) 50%, var(--blue))",
          position: "relative",
        }}>
          {/* Center mark */}
          <div style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: "2px",
            height: "14px",
            background: "var(--border)",
            borderRadius: "1px",
          }} />

          {/* Needle */}
          <div style={{
            position: "absolute",
            left: `${position}%`,
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            background: getColor(),
            border: "2px solid var(--bg)",
            transition: "left 0.5s ease",
            boxShadow: `0 0 8px ${getColor()}66`,
          }} />
        </div>
      </div>

      {/* Axis labels */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        fontFamily: "var(--font-mono)",
        fontSize: "0.6rem",
        color: "var(--text-muted)",
      }}>
        <span>negative</span>
        <span>neutral</span>
        <span>positive</span>
      </div>
    </div>
  );
}