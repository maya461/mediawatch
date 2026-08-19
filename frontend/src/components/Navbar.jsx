import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("userEmail");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    navigate("/auth");
  };

  const links = [
    { to: "/", label: "Home" },
    { to: "/analyze", label: "Analyze" },
    { to: "/history", label: "History" },
  ];

  return (
    <nav style={{
      borderBottom: "1px solid var(--border)",
      padding: "0 2rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "56px",
      position: "sticky",
      top: 0,
      background: "var(--bg)",
      zIndex: 100,
    }}>
      <Link to="/" style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.85rem",
        letterSpacing: "0.08em",
        color: "var(--accent)",
      }}>
        MEDIAWATCH
      </Link>

      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            style={{
              fontSize: "0.85rem",
              color: pathname === to ? "var(--text)" : "var(--text-muted)",
              borderBottom: pathname === to ? "1px solid var(--accent)" : "none",
              paddingBottom: "2px",
            }}
          >
            {label}
          </Link>
        ))}

        {userEmail ? (
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.68rem",
              color: "var(--text-muted)",
            }}>
              {userEmail}
            </span>
            <button
              onClick={handleLogout}
              style={{
                background: "transparent",
                border: "1px solid var(--border)",
                borderRadius: "4px",
                padding: "3px 10px",
                fontFamily: "var(--font-mono)",
                fontSize: "0.68rem",
                color: "var(--text-muted)",
                cursor: "pointer",
              }}
            >
              logout
            </button>
          </div>
        ) : (
          <Link
            to="/auth"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "var(--accent)",
              border: "1px solid var(--accent)",
              borderRadius: "4px",
              padding: "3px 10px",
            }}
          >
            login
          </Link>
        )}
      </div>
    </nav>
  );
}