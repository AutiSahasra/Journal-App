import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// Navbar shown on authenticated pages.
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const username = localStorage.getItem("user") || "Friend";

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/dashboard" className="navbar-brand" onClick={closeMenu}>
          My Little Diary ♡
        </Link>

        <button
          className="navbar-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`navbar-bar ${menuOpen ? "open" : ""}`}></span>
          <span className={`navbar-bar ${menuOpen ? "open" : ""}`}></span>
          <span className={`navbar-bar ${menuOpen ? "open" : ""}`}></span>
        </button>

        <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <Link to="/dashboard" onClick={closeMenu}>
            Home
          </Link>
          <Link to="/create-diary" onClick={closeMenu}>
            New Diary
          </Link>
          <span className="navbar-user">Welcome, {username} ♡</span>
          <button className="navbar-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
