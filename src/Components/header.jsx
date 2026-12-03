import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./header.css";
import logo from "../assets/logo-dark.png";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/integration", label: "Integrations" },
  { to: "/services", label: "Services" },
  { to: "/support", label: "Help & Support" },
  { to: "/contact", label: "Contact" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    document.body.classList.toggle("menu-open", menuOpen);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth > 1020 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="site-header-inner">
        <Link to="/" className="site-logo" aria-label="A Haalo home">
          <img src={logo} alt="A Haalo AI Hotel PMS" width="1400" height="457" decoding="async" />
        </Link>

        <nav className={`site-nav ${menuOpen ? "open" : ""}`} aria-label="Main">
          <div className="site-nav-head">
            <img src={logo} alt="" width="1400" height="457" decoding="async" />
            <button type="button" className="site-nav-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <span />
              <span />
            </button>
          </div>
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`site-nav-link ${location.pathname === item.to ? "active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
          <div className="site-nav-foot mobile-only">
            <a
              href="https://app.ahaalo.com"
              className="btn btn-primary site-nav-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              Log in
            </a>
          </div>
        </nav>

        <div className="site-header-actions">
          <a
            href="https://app.ahaalo.com"
            className="btn btn-primary site-login"
            target="_blank"
            rel="noopener noreferrer"
          >
            Log in
          </a>
        </div>

        <button
          type="button"
          className={`site-burger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen((p) => !p)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      {menuOpen && <div className="site-overlay" onClick={() => setMenuOpen(false)} />}
    </header>
  );
}

export default Header;
