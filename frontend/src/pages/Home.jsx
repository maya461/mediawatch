import { useNavigate } from "react-router-dom";

const FEATURES = [
  {
    tag: "NLP",
    title: "Manipulation Detection",
    desc: "Scores emotional manipulation using transformer models. Shows exactly which phrases drive the score.",
  },
  {
    tag: "VISUALIZATION",
    title: "Trigger Word Map",
    desc: "Color-codes fear, anger, guilt, and tribal language directly inside the original text.",
  },
  {
    tag: "ZERO-SHOT",
    title: "Misinformation Patterns",
    desc: "Flags suspicious narrative structures — exaggerated claims, unsupported assertions — without full fact-checking.",
  },
  {
    tag: "XAI",
    title: "Explainable AI",
    desc: "Every score comes with a reason. The most influential words are ranked so you understand the 'why'.",
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <main style={{ maxWidth: "860px", margin: "0 auto", padding: "4rem 2rem" }}>

      {/* Hero */}
      <div style={{ marginBottom: "4rem" }}>
        <div style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.7rem",
          color: "var(--accent)",
          letterSpacing: "0.1em",
          marginBottom: "1rem",
        }}>
          MEDIA INTELLIGENCE PLATFORM
        </div>

        <h1 style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
          lineHeight: 1.15,
          fontWeight: 400,
          marginBottom: "1.25rem",
          color: "var(--text)",
        }}>
          Understand how media
          <br />
          <span style={{ color: "var(--accent)", fontStyle: "italic" }}>manipulates</span> you.
        </h1>

        <p style={{
          fontSize: "1rem",
          color: "var(--text-muted)",
          maxWidth: "520px",
          lineHeight: 1.7,
          marginBottom: "2rem",
        }}>
          Paste any article, tweet, or headline. MediaWatch analyzes the emotional engineering,
          psychological triggers, and narrative bias — and explains exactly how it works.
        </p>

        <button
          onClick={() => navigate("/analyze")}
          style={{
            background: "var(--accent)",
            color: "#000",
            border: "none",
            borderRadius: "4px",
            padding: "0.65rem 1.75rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.8rem",
            letterSpacing: "0.06em",
            cursor: "pointer",
          }}
        >
          START ANALYZING →
        </button>
      </div>

      {/* Divider */}
      <div style={{ borderTop: "1px solid var(--border)", marginBottom: "3rem" }} />

      {/* Features grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
        gap: "1px",
        background: "var(--border)",
        border: "1px solid var(--border)",
        borderRadius: "6px",
        overflow: "hidden",
      }}>
        {FEATURES.map(({ tag, title, desc }) => (
          <div
            key={title}
            style={{
              background: "var(--surface)",
              padding: "1.5rem",
            }}
          >
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6rem",
              color: "var(--accent)",
              letterSpacing: "0.1em",
              marginBottom: "0.5rem",
            }}>
              {tag}
            </div>
            <div style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.15rem",
              marginBottom: "0.5rem",
              color: "var(--text)",
            }}>
              {title}
            </div>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
              {desc}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom note */}
      <p style={{
        marginTop: "3rem",
        fontFamily: "var(--font-mono)",
        fontSize: "0.68rem",
        color: "var(--text-muted)",
        lineHeight: 1.6,
      }}>
        Models used — emotion: j-hartmann/emotion-english-distilroberta-base ·
        toxicity: unitary/toxic-bert · bias: cardiffnlp/twitter-roberta-base-sentiment ·
        misinfo: facebook/bart-large-mnli
      </p>
    </main>
  );
}