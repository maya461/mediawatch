import { useState } from "react";

export default function InputPanel({ onAnalyze, loading }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (text.trim().length >= 20 && !loading) onAnalyze(text.trim());
  };

  const charCount = text.length;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <section className="input-panel" aria-label="Text to analyze">
      <div className="input-panel-head">
        <span>Paste an article, post, headline, or transcript</span>
        <span className="subtle-label">Your text stays yours</span>
      </div>

      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if ((event.ctrlKey || event.metaKey) && event.key === "Enter") handleSubmit();
        }}
        placeholder="Paste or type the text you want to look at..."
        aria-label="Text to analyze"
      />

      <div className="input-panel-foot">
        <span className="input-count">
          {wordCount} {wordCount === 1 ? "word" : "words"}, {charCount} characters
          {charCount > 0 && charCount < 20 ? " · Add a little more text" : ""}
        </span>
        <button
          className="input-analyze"
          onClick={handleSubmit}
          disabled={charCount < 20 || loading}
        >
          {loading ? "Taking a look…" : "Analyze text →"}
        </button>
      </div>
    </section>
  );
}
