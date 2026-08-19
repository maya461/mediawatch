import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { analyzeText } from "../api/client.js";
import InputPanel from "../components/InputPanel.jsx";
import ScoreCard from "../components/ScoreCard.jsx";
import EmotionChart from "../components/EmotionChart.jsx";
import HighlightedText from "../components/HighlightedText.jsx";
import BiasIndicator from "../components/BiasIndicator.jsx";

function LoginWall() {
  const navigate = useNavigate();
  return (
    <main style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div style={{ textAlign: "center", maxWidth: "380px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--accent)", letterSpacing: "0.1em", marginBottom: "1rem" }}>
          ACCESS RESTRICTED
        </div>
        <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", fontWeight: 400, color: "var(--text)", marginBottom: "0.75rem" }}>
          Login to analyze content
        </h2>
        <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.6, marginBottom: "2rem" }}>
          Create a free account to analyze media, detect manipulation, and save your history.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
          <button
            onClick={() => navigate("/auth")}
            style={{
              background: "var(--accent)", color: "#000", border: "none",
              borderRadius: "4px", padding: "0.6rem 1.5rem",
              fontFamily: "var(--font-mono)", fontSize: "0.78rem",
              letterSpacing: "0.06em", cursor: "pointer",
            }}
          >
            LOGIN →
          </button>
          <button
            onClick={() => navigate("/auth")}
            style={{
              background: "transparent", color: "var(--text-muted)",
              border: "1px solid var(--border)", borderRadius: "4px",
              padding: "0.6rem 1.5rem", fontFamily: "var(--font-mono)",
              fontSize: "0.78rem", letterSpacing: "0.06em", cursor: "pointer",
            }}
          >
            SIGN UP
          </button>
        </div>
      </div>
    </main>
  );
}

export default function Analyze() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [inputText, setInputText] = useState("");

  const token = localStorage.getItem("token");
  if (!token) return <LoginWall />;

  const handleAnalyze = async (text) => {
    setLoading(true);
    setError(null);
    setInputText(text);
    try {
      const data = await analyzeText(text);
      setResult(data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("userEmail");
        window.location.reload();
      }
      setError(err.response?.data?.detail || "Something went wrong. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ maxWidth: "960px", margin: "0 auto", padding: "2.5rem 2rem" }}>

      <div style={{ marginBottom: "1.75rem" }}>
        <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", fontWeight: 400, color: "var(--text)", marginBottom: "0.25rem" }}>
          Analyze Content
        </h2>
        <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
          Paste any text — article, tweet, headline, transcript.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <InputPanel onAnalyze={handleAnalyze} loading={loading} />
      </div>

      {error && (
        <div style={{
          background: "#e0525211", border: "1px solid var(--red)", borderRadius: "6px",
          padding: "0.85rem 1rem", color: "var(--red)", fontFamily: "var(--font-mono)",
          fontSize: "0.8rem", marginBottom: "2rem",
        }}>
          {error}
        </div>
      )}

      {loading && (
        <div style={{ textAlign: "center", padding: "3rem", fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--text-muted)", letterSpacing: "0.06em" }}>
          <div style={{ marginBottom: "0.5rem", color: "var(--accent)" }}>ANALYZING</div>
          Running 4 models — may take 10–20s on first load...
        </div>
      )}

      {result && !loading && (
        <div>
          {/* Summary banner */}
          <div style={{
            background: "var(--surface)", border: "1px solid var(--border)",
            borderLeft: "3px solid var(--accent)", borderRadius: "0 6px 6px 0",
            padding: "1rem 1.25rem", marginBottom: "1.75rem",
            fontSize: "0.88rem", color: "var(--text)", lineHeight: 1.6,
          }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--accent)", marginRight: "0.75rem", letterSpacing: "0.08em" }}>
              SUMMARY
            </span>
            {result.summary}
          </div>

          {/* Scores */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "1rem" }}>
            <ScoreCard label="Manipulation Score" score={result.manipulation_score} sublabel={result.manipulation_label} />
            <ScoreCard label="Toxicity Score" score={result.toxicity_score} sublabel={result.toxicity_score >= 65 ? "High" : result.toxicity_score >= 35 ? "Moderate" : "Low"} />
            <ScoreCard label="Misinfo Indicators" score={result.misinfo_score} sublabel={result.misinfo_score >= 65 ? "High" : result.misinfo_score >= 35 ? "Moderate" : "Low"} description={result.misinfo_label} />
          </div>

          {/* Charts */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            <EmotionChart emotions={result.emotions} />
            <BiasIndicator biasLabel={result.bias_label} biasScore={result.bias_score} />
          </div>

          {/* Highlighted text */}
          <div style={{ marginBottom: "1rem" }}>
            <HighlightedText text={inputText} triggerPhrases={result.trigger_phrases} />
          </div>

          {/* Explainable AI */}
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "6px", padding: "1.25rem" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.08em", marginBottom: "1rem" }}>
              EXPLAINABLE AI — TOP INFLUENTIAL WORDS
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {result.shap_top_words.map(({ word, importance }, i) => {
                const opacity = Math.max(0.35, 1 - i * 0.08);
                return (
                  <span key={word} title={`importance: ${importance}`} style={{
                    fontFamily: "var(--font-mono)", fontSize: "0.78rem",
                    padding: "3px 10px", borderRadius: "3px",
                    border: "1px solid var(--border)",
                    color: `rgba(232, 197, 71, ${opacity})`,
                    background: `rgba(232, 197, 71, ${opacity * 0.07})`,
                  }}>
                    {word}
                  </span>
                );
              })}
            </div>
            <p style={{ marginTop: "0.85rem", fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
              Brighter = more influential to the manipulation score.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}