"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data/navigation";
import { COMPANY_INFO } from "@/data/roseEvModels";
import { scrollToSection } from "@/lib/scroll";
import "./SiteHeader.css";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <header
        className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}
        aria-label="Primary Navigation"
      >
        <a href="#home" className="site-header-brand">
          <img
            src={COMPANY_INFO.logoSrc}
            alt={COMPANY_INFO.name}
            className="site-header-logo"
          />
          <span>{COMPANY_INFO.name}</span>
        </a>

        <nav aria-label="Main Menu">
          <ul className="site-nav-desktop">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={link.href} className="site-nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header-actions">
          <a
            href={`tel:+91${COMPANY_INFO.primaryPhone}`}
            className="site-header-call"
            aria-label={`Call ${COMPANY_INFO.primaryPhone}`}
          >
            Call
          </a>
          <a href="#enquiry" className="site-header-cta">
            Enquire Now
          </a>
          <button
            type="button"
            className="site-menu-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen(true)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="mobile-drawer-top">
            <div className="site-header-brand">
              <img
                src={COMPANY_INFO.logoSrc}
                alt={COMPANY_INFO.name}
                className="site-header-logo"
              />
              <span>{COMPANY_INFO.name}</span>
            </div>
            <button
              type="button"
              className="mobile-drawer-close"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              ✕
            </button>
          </div>

          <ul className="mobile-drawer-list">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="mobile-drawer-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                >
                  <span className="mobile-drawer-idx">{link.indexLabel}</span>
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer-ctas">
            <a
              href={`tel:+91${COMPANY_INFO.primaryPhone}`}
              className="mobile-drawer-cta-secondary"
            >
              Call {COMPANY_INFO.primaryPhone}
            </a>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                "Hello ROSE EV AMPERE, I would like to enquire about Ampere electric scooters."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-drawer-cta-primary"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      )}
    </>
  );
}
