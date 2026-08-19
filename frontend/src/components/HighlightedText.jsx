// Color codes trigger words in the original text

const CATEGORY_COLORS = {
  fear: "#e05252",      // red
  anger: "#e0813a",     // orange
  guilt: "#a78bfa",     // purple
  tribal: "#6b9fd4",    // blue
};

const CATEGORY_LABELS = {
  fear: "Fear",
  anger: "Anger",
  guilt: "Guilt",
  tribal: "Tribal",
};

export default function HighlightedText({ text, triggerPhrases }) {
  if (!triggerPhrases || triggerPhrases.length === 0) {
    return (
      <div style={{ padding: "1.25rem", fontFamily: "var(--font-sans)", fontSize: "0.92rem", lineHeight: 1.75, color: "var(--text)" }}>
        {text}
      </div>
    );
  }

  // Build a map: word → category
  const triggerMap = {};
  triggerPhrases.forEach(({ text: t, category }) => {
    triggerMap[t.toLowerCase()] = category;
  });

  // Tokenize and mark up
  // Simple word-boundary split keeping spaces/punctuation
  const tokens = text.split(/(\s+)/);

  const rendered = tokens.map((token, i) => {
    const clean = token.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    const category = triggerMap[clean] || triggerMap[token.toLowerCase()];

    if (category) {
      const color = CATEGORY_COLORS[category] || "var(--accent)";
      return (
        <mark
          key={i}
          title={CATEGORY_LABELS[category]}
          style={{
            background: `${color}22`,
            color: color,
            borderBottom: `1px solid ${color}`,
            borderRadius: "2px",
            padding: "0 1px",
            cursor: "help",
          }}
        >
          {token}
        </mark>
      );
    }

    return <span key={i}>{token}</span>;
  });

  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: "6px",
      overflow: "hidden",
    }}>
      {/* Header */}
      <div style={{
        padding: "0.75rem 1rem",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "0.5rem",
      }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.08em" }}>
          PSYCHOLOGICAL TRIGGER MAP
        </span>

        {/* Legend */}
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
            <span key={cat} style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.7rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: color, display: "inline-block" }} />
              {cat}
            </span>
          ))}
        </div>
      </div>

      {/* Text */}
      <div style={{
        padding: "1.25rem",
        fontFamily: "var(--font-sans)",
        fontSize: "0.92rem",
        lineHeight: 1.85,
        color: "var(--text)",
        maxHeight: "320px",
        overflowY: "auto",
      }}>
        {rendered}
      </div>
    </div>
  );
}