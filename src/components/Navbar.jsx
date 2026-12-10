import { useState, useEffect } from "react";
import { FiMenu, FiX, FiExternalLink } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-inner">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">RB</span>
          <span className="brand-text">
            {PROFILE.firstName} <span>{PROFILE.lastName}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE.resumeViewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume-btn"
          >
            Resume <FiExternalLink aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-nav-link"
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE.resumeViewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-nav-resume"
            onClick={closeMenu}
          >
            Resume <FiExternalLink aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
