"use client";

import { useState } from "react";

const menuItems = [
  { label: "Home", href: "/#top" },
  { label: "Products", href: "/#objects" },
  { label: "Macro Kii", href: "/macrokii" },
  { label: "Cyberdecks", href: "/cyberdecks" },
];

export default function SiteIndex() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav aria-label="Akiiro navigation" className="nav home-motion-nav">
        <a className="wordmark" href="/#top" aria-label="Akiiro Vision home">AKIIRO<span>®</span></a>
        <div className="nav-center">Independent intelligence / 2026</div>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>
          <span>{menuOpen ? "Close" : "Index"}</span><i /><i />
        </button>
      </nav>

      <aside className={`menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="menu-count">01-04 / Index</div>
        {menuItems.map((item, index) => (
          <a
            href={item.href}
            key={item.label}
            onClick={() => setMenuOpen(false)}
          >
            <small>0{index + 1}</small>{item.label}
          </a>
        ))}
      </aside>
    </>
  );
}
