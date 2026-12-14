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
    <nav className="site-nav" aria-label="Main navigation">
      <Link to="/" className="brand">
        <span className="brand-mark" aria-hidden="true">m</span>
        <span>MediaWatch</span>
      </Link>

      <div className="nav-links">
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className={`nav-link${pathname === to ? " active" : ""}`}
            aria-current={pathname === to ? "page" : undefined}
          >
            {label}
          </Link>
        ))}

        {userEmail ? (
          <div className="nav-account">
            <span className="nav-email" title={userEmail}>{userEmail}</span>
            <button className="nav-button" onClick={handleLogout}>Log out</button>
          </div>
        ) : (
          <Link className="nav-login" to="/auth">Log in</Link>
        )}
      </div>
    </nav>
  );
}
