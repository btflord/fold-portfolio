import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useGo } from "../nav-helpers";
import "./nav.css";

export default function Nav({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const go = useGo();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--solid" : ""}`}>
      <div className="nav-inner wrap">
        <Link to="/" className="nav-logo" aria-label="Fold home">
          <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="1" y1="16" x2="31" y2="16" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <span>Fold</span>
          <sup>®</sup>
        </Link>

        <nav className="nav-links mono">
          <button onClick={() => go("work")}>Work</button>
          <button onClick={() => go("studio")}>Studio</button>
          <button onClick={() => go("contact")}>Contact</button>
        </nav>

        <div className="nav-right">
          <button className="nav-cta mono" onClick={() => go("contact")}>
            <span className="nav-dot" />
            Available — 2026
          </button>
          <button
            className="nav-theme"
            onClick={onToggleTheme}
            aria-label="Toggle light or dark mode"
            title={theme === "dark" ? "Switch to light" : "Switch to dark"}
          >
            {theme === "dark" ? "☼" : "☾"}
          </button>
        </div>
      </div>
    </header>
  );
}
