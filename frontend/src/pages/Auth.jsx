import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, signup } from "../api/client.js";

export default function Auth() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    if (!email || !password) {
      setError("Enter your email and password to continue.");
      return;
    }

    setLoading(true);
    try {
      const data = mode === "login"
        ? await login(email, password)
        : await signup(email, password);
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("userEmail", email);
      navigate("/analyze");
    } catch (err) {
      setError(err.response?.data?.detail || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const isLogin = mode === "login";

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <div className="eyebrow">{isLogin ? "Welcome back" : "Join MediaWatch"}</div>
        <h1 style={{
          marginBottom: "0.35rem",
          fontFamily: "var(--font-serif)",
          fontSize: "2.4rem",
          fontWeight: 400,
          lineHeight: 1.1,
        }}>
          {isLogin ? "Good to see you." : "Make room to think."}
        </h1>
        <p style={{ marginBottom: "1.5rem", color: "var(--text-muted)", fontSize: "0.87rem" }}>
          {isLogin
            ? "Log in to pick up where you left off."
            : "Create an account to save your analysis history."}
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
          <div style={{ marginBottom: "1.2rem" }}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 8 characters"
              required
            />
          </div>

          {error && (
            <div role="alert" style={{
              marginBottom: "1rem",
              border: "1px solid #e8c7c1",
              borderRadius: "7px",
              padding: "0.65rem 0.8rem",
              background: "#fbefed",
              color: "var(--red)",
              fontSize: "0.82rem",
            }}>
              {error}
            </div>
          )}

          <button
            className="button-primary"
            type="submit"
            disabled={loading}
            style={{ width: "100%", opacity: loading ? 0.7 : 1 }}
          >
            {loading ? "One moment…" : isLogin ? "Log in →" : "Create account →"}
          </button>
        </form>

        <p style={{ marginTop: "1.2rem", color: "var(--text-muted)", fontSize: "0.82rem", textAlign: "center" }}>
          {isLogin ? "New here? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => {
              setMode(isLogin ? "signup" : "login");
              setError(null);
            }}
            style={{
              border: 0,
              padding: 0,
              background: "transparent",
              color: "var(--accent)",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            {isLogin ? "Create an account" : "Log in"}
          </button>
        </p>
      </section>
    </main>
  );
}
