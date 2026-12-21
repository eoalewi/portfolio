import { useState } from "react";
import { nav, profile } from "../content";

function Header() {
  const [open, setOpen] = useState(false);

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  }

  return (
    <header className="header">
      <div className="wrap header-row">
        <a href="#top" className="brand">
          <span className="monogram">{profile.lastName[0]}</span>
          {profile.firstName} {profile.lastName}
        </a>
        <nav className={open ? "nav open" : "nav"}>
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="pill outline" href={profile.resume} target="_blank">Résumé</a>
          <button className="icon-button" onClick={toggleTheme} aria-label="Switch colour theme">◐</button>
          <button className="icon-button menu" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
