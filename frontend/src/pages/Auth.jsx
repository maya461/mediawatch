import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, signup } from "../api/client.js";

export default function Auth() {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setError(null);
    if (!email || !password) return setError("Fill in both fields.");
    setLoading(true);
    try {
      const data = mode === "login" ? await login(email, password) : await signup(email, password);
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("userEmail", email);
      navigate("/analyze");
    } catch (err) {
      setError(err.response?.data?.detail || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{
      minHeight: "80vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem",
    }}>
      <div style={{
        width: "100%",
        maxWidth: "400px",
      }}>

        {/* Title */}
        <div style={{ marginBottom: "2rem", textAlign: "center" }}>
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "var(--accent)",
            letterSpacing: "0.1em",
            marginBottom: "0.5rem",
          }}>
            MEDIAWATCH
          </div>
          <h1 style={{
            fontFamily: "var(--font-serif)",
            fontSize: "2rem",
            fontWeight: 400,
            color: "var(--text)",
          }}>
            {mode === "login" ? "Welcome back" : "Create account"}
          </h1>
        </div>

        {/* Card */}
        <div style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "6px",
          padding: "2rem",
        }}>

          {/* Email */}
          <div style={{ marginBottom: "1rem" }}>
            <label style={{
              display: "block",
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              color: "var(--text-muted)",
              letterSpacing: "0.08em",
              marginBottom: "0.4rem",
            }}>
              EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{
                width: "100%",
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "4px",
                padding: "0.6rem 0.85rem",
                color: "var(--text)",
                fontFamily: "var(--font-sans)",
                fontSize: "0.9rem",
                outline: "none",
              }}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{
              display: "block",
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              color: "var(--text-muted)",
              letterSpacing: "0.08em",
              marginBottom: "0.4rem",
            }}>
              PASSWORD
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              style={{
                width: "100%",
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "4px",
                padding: "0.6rem 0.85rem",
                color: "var(--text)",
                fontFamily: "var(--font-sans)",
                fontSize: "0.9rem",
                outline: "none",
              }}
            />
          </div>

          {/* Error */}
          {error && (
            <div style={{
              background: "#e0525211",
              border: "1px solid var(--red)",
              borderRadius: "4px",
              padding: "0.6rem 0.85rem",
              color: "var(--red)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              marginBottom: "1rem",
            }}>
              {error}
            </div>
          )}

          {/* Submit button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: "100%",
              background: loading ? "var(--border)" : "var(--accent)",
              color: loading ? "var(--text-muted)" : "#000",
              border: "none",
              borderRadius: "4px",
              padding: "0.65rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              letterSpacing: "0.06em",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "PLEASE WAIT..." : mode === "login" ? "LOGIN →" : "CREATE ACCOUNT →"}
          </button>
        </div>

        {/* Toggle login/signup */}
        <p style={{
          textAlign: "center",
          marginTop: "1.25rem",
          fontFamily: "var(--font-mono)",
          fontSize: "0.72rem",
          color: "var(--text-muted)",
        }}>
          {mode === "login" ? "No account? " : "Already have one? "}
          <span
            onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(null); }}
            style={{ color: "var(--accent)", cursor: "pointer" }}
          >
            {mode === "login" ? "Sign up" : "Log in"}
          </span>
        </p>

      </div>
    </main>
  );
}