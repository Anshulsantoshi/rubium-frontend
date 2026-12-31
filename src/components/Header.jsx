import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";

const NAV_ITEMS = [
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/work", label: "Our work" },
  { to: "/labs", label: "Labs" },
  { to: "/company", label: "Company" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="v8-header">
      <div className="wrap between">
        <Link to="/" className="logo" aria-label="Rubium AI home">
          <img src="/images/rubium-logoshine.png" alt="" />
          RUBIUM AI
        </Link>

        <nav
          id="nav"
          className={menuOpen ? "open" : ""}
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="v8-header-controls">
          <button
            id="theme"
            type="button"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            title="Toggle light and dark mode"
            onClick={toggleTheme}
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path
                className="moon"
                d="M21 13a9 9 0 1 1-10-10A8 8 0 0 0 21 13Z"
              />
              <g className="sun">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3" />
              </g>
            </svg>
          </button>

          <button
            type="button"
            className="menu"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "×" : "☰"}
          </button>

          <Link className="btn" to="/contact">
            Book a call <span>↗</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
