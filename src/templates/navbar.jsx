
import React, { useState } from "react";
import "./navbar.css";
import { Link, useLocation } from "react-router-dom";
import ProfilePopup from "./ProfilePopup";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar navbar-dark custom-navbar">
      <div className="container-fluid navbar-container">

        {/* Brand */}
        <div className="brand">
          <Link to="/" className="navbar-brand">
            <ProfilePopup />
            <h2>Bhagesh Gurabasagol</h2>
          </Link>

          {/* Mobile menu button */}
          <button
            className={`navbar-toggler ${menuOpen ? "active" : ""}`}
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Navigation links */}
        <div className={`navbar-menu ${menuOpen ? "show" : ""}`}>
          <ul className="navbar-nav">
            <li>
              <Link
                className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
                to="/"
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                className={`nav-link ${location.pathname === "/skills" ? "active" : ""}`}
                to="/skills"
                onClick={closeMenu}
              >
                Skills
              </Link>
            </li>

            <li>
              <Link
                className={`nav-link ${location.pathname === "/project" ? "active" : ""}`}
                to="/project"
                onClick={closeMenu}
              >
                Projects
              </Link>
            </li>

            <li>
              <Link
                className={`nav-link ${location.pathname === "/Contact" ? "active" : ""}`}
                to="/Contact"
                onClick={closeMenu}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
