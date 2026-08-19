import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const SCORE_COLOR = (score) => {
  if (score >= 65) return "var(--red)";
  if (score >= 35) return "var(--orange)";
  return "var(--green)";
};

function LoginWall() {
  const navigate = useNavigate();
  return (
    <main style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div style={{ textAlign: "center", maxWidth: "380px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--accent)", letterSpacing: "0.1em", marginBottom: "1rem" }}>
          ACCESS RESTRICTED
        </div>
        <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", fontWeight: 400, color: "var(--text)", marginBottom: "0.75rem" }}>
          Login to view history
        </h2>
        <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.6, marginBottom: "2rem" }}>
          Your analysis history is saved per account. Login to see everything you've analyzed.
        </p>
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
      </div>
    </main>
  );
}

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const userEmail = localStorage.getItem("userEmail");

  // Show login wall immediately if not logged in
  if (!token) return <LoginWall />;

  useEffect(() => {
    axios
      .get(`${BASE_URL}/analyze/history`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((r) => setHistory(r.data))
      .catch((err) => {
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("userEmail");
          navigate("/auth");
        } else {
          setError("Could not load history.");
        }
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <main style={{ maxWidth: "860px", margin: "0 auto", padding: "3rem 2rem", fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--text-muted)" }}>
        Loading history...
      </main>
    );
  }

  return (
    <main style={{ maxWidth: "860px", margin: "0 auto", padding: "2.5rem 2rem" }}>

      <div style={{ marginBottom: "2rem" }}>
        <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", fontWeight: 400, color: "var(--text)", marginBottom: "0.25rem" }}>
          Your History
        </h2>
        <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
          Logged in as <span style={{ color: "var(--accent)" }}>{userEmail}</span> · {history.length} analysis{history.length !== 1 ? "es" : ""} saved
        </p>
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

      {history.length === 0 && !error && (
        <div style={{
          padding: "3rem", textAlign: "center", fontFamily: "var(--font-mono)",
          fontSize: "0.8rem", color: "var(--text-muted)",
          border: "1px dashed var(--border)", borderRadius: "6px",
        }}>
          No history yet.{" "}
          <span
            onClick={() => navigate("/analyze")}
            style={{ color: "var(--accent)", cursor: "pointer" }}
          >
            Go analyze something →
          </span>
        </div>
      )}

      <div style={{
        display: "flex", flexDirection: "column", gap: "1px",
        background: "var(--border)", border: "1px solid var(--border)",
        borderRadius: "6px", overflow: "hidden",
      }}>
        {history.map((item) => (
          <div key={item.id} style={{
            background: "var(--surface)", padding: "1.1rem 1.25rem",
            display: "grid", gridTemplateColumns: "1fr auto",
            gap: "1rem", alignItems: "start",
          }}>
            <div>
              <p style={{
                fontSize: "0.88rem", color: "var(--text)", lineHeight: 1.5,
                marginBottom: "0.35rem",
                display: "-webkit-box", WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical", overflow: "hidden",
              }}>
                {item.text_snippet}
              </p>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)" }}>
                {item.summary}
              </p>
            </div>

            <div style={{ textAlign: "right", minWidth: "110px" }}>
              <div style={{
                fontFamily: "var(--font-mono)", fontSize: "1.1rem",
                color: SCORE_COLOR(item.manipulation_score), marginBottom: "0.2rem",
              }}>
                {Math.round(item.manipulation_score)}%
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)" }}>
                manipulation
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)", marginTop: "0.15rem" }}>
                {item.dominant_emotion}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--border)", marginTop: "0.35rem" }}>
                {new Date(item.created_at).toLocaleDateString("en-GB", {
                  day: "numeric", month: "short", year: "numeric",
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}