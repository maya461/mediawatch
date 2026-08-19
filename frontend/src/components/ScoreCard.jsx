// Reusable score card for manipulation, toxicity, misinfo etc.

const LEVEL_COLORS = {
  High: "var(--red)",
  Moderate: "var(--orange)",
  Low: "var(--green)",
  Neutral: "var(--green)",
  "Negative framing": "var(--orange)",
  "Positive framing": "var(--blue)",
};

export default function ScoreCard({ label, score, sublabel, description }) {
  const color = LEVEL_COLORS[sublabel] || "var(--accent)";
  const pct = Math.min(Math.round(score), 100);

  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: "6px",
      padding: "1.25rem",
    }}>
      {/* Label */}
      <div style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.65rem",
        color: "var(--text-muted)",
        letterSpacing: "0.08em",
        marginBottom: "0.75rem",
        textTransform: "uppercase",
      }}>
        {label}
      </div>

      {/* Score + level */}
      <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", marginBottom: "0.75rem" }}>
        <span style={{
          fontFamily: "var(--font-serif)",
          fontSize: "2.4rem",
          lineHeight: 1,
          color: color,
        }}>
          {pct}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)" }}>/ 100</span>

        {sublabel && (
          <span style={{
            marginLeft: "auto",
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: color,
            padding: "2px 8px",
            border: `1px solid ${color}`,
            borderRadius: "3px",
          }}>
            {sublabel}
          </span>
        )}
      </div>

      {/* Progress bar */}
      <div style={{
        height: "3px",
        background: "var(--border)",
        borderRadius: "2px",
        overflow: "hidden",
        marginBottom: description ? "0.75rem" : 0,
      }}>
        <div style={{
          height: "100%",
          width: `${pct}%`,
          background: color,
          borderRadius: "2px",
          transition: "width 0.6s ease",
        }} />
      </div>

      {description && (
        <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
          {description}
        </p>
      )}
    </div>
  );
}