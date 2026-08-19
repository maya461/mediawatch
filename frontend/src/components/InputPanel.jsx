import { useState } from "react";

export default function InputPanel({ onAnalyze, loading }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (text.trim().length >= 20) onAnalyze(text.trim());
  };

  const charCount = text.length;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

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
        gap: "0.5rem",
      }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)", letterSpacing: "0.06em" }}>
          INPUT
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--border)" }}>—</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)" }}>
          paste article, tweet, headline, or any text
        </span>
      </div>

      {/* Textarea */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type content here..."
        style={{
          width: "100%",
          minHeight: "200px",
          background: "transparent",
          border: "none",
          outline: "none",
          padding: "1.25rem",
          color: "var(--text)",
          fontFamily: "var(--font-sans)",
          fontSize: "0.95rem",
          lineHeight: 1.7,
          resize: "vertical",
        }}
      />

      {/* Footer */}
      <div style={{
        padding: "0.75rem 1rem",
        borderTop: "1px solid var(--border)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)" }}>
          {wordCount} words · {charCount} chars
        </span>

        <button
          onClick={handleSubmit}
          disabled={charCount < 20 || loading}
          style={{
            background: loading ? "var(--border)" : "var(--accent)",
            color: loading ? "var(--text-muted)" : "#000",
            border: "none",
            borderRadius: "4px",
            padding: "0.45rem 1.2rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            letterSpacing: "0.06em",
            cursor: charCount < 20 || loading ? "not-allowed" : "pointer",
            transition: "background 0.15s",
          }}
        >
          {loading ? "ANALYZING..." : "ANALYZE →"}
        </button>
      </div>
    </div>
  );
}