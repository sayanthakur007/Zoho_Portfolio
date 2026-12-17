import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, profile } from "../data/profile";
import { useTheme } from "../theme/ThemeContext";

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open ]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="glass-nav fixed inset-x-0 top-0 z-50">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
        >
          <Link to="/" className="flex items-center gap-3" aria-label="Sayan Thakur home">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl font-display text-sm font-extrabold"
              style={{ background: "var(--primary)", color: "var(--btn-primary-text)" }}
              aria-hidden="true"
            >
              {profile.initials}
            </span>
            <span className="leading-tight">
              <span className="font-display block text-[15px] font-bold text-[var(--text)]">
                {profile.name}
              </span>
              <span className="block text-[11px] font-medium text-[var(--muted)]">
                {profile.shortTitle}
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((l: any) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive ? "t-chip" : "text-[var(--muted)] hover:text-[var(--text)]"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              href={profile.resumePath}
              download="Sayan-Thakur-Resume.pdf"
              className="btn-primary hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold sm:inline-flex"
            >
              <Download size={16} /> Resume
            </a>
            <button
              type="button"
              className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full md:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile panel */}
        {open && (
          <div className="border-t t-line bg-[var(--bg)] px-4 pb-6 pt-3 md:hidden">
            <ul className="space-y-1">
              {navLinks.map((l: any) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-[15px] font-semibold ${
                        isActive ? "t-chip" : "text-[var(--muted)]"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <a
              href={profile.resumePath}
              download="Sayan-Thakur-Resume.pdf"
              className="btn-primary mt-3 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold"
            >
              <Download size={16} /> Download Resume
            </a>
          </div>
        )}
      </header>
    </>
  );
}
