"use client";

import { useEffect, useState } from "react";
import { COMPANY_INFO } from "@/data/roseEvModels";
import { prefersReducedMotion } from "@/lib/scroll";
import "./IntroPreloader.css";

const SESSION_KEY = "rose_ev_intro_seen";

export default function IntroPreloader() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (typeof window === "undefined") return;

    const alreadySeen = window.sessionStorage.getItem(SESSION_KEY);
    if (alreadySeen) return;

    setVisible(true);

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
      window.sessionStorage.setItem(SESSION_KEY, "1");
    }, 1650);

    const removeTimer = window.setTimeout(() => {
      setVisible(false);
    }, 2200);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  const handleSkip = () => {
    window.sessionStorage.setItem(SESSION_KEY, "1");
    setExiting(true);
    window.setTimeout(() => setVisible(false), 300);
  };

  if (!visible) return null;

  return (
    <div
      className={`intro-preloader ${exiting ? "intro-preloader--exiting" : ""}`}
      role="status"
      aria-label="ROSE EV AMPERE loading"
    >
      <div className="intro-logo-ring">
        <img
          src={COMPANY_INFO.logoSrc}
          alt={COMPANY_INFO.name}
          className="intro-logo-img"
        />
      </div>
      <div className="intro-brand-title">{COMPANY_INFO.name}</div>
      <div className="intro-brand-sub">{COMPANY_INFO.tagline}</div>
      <div className="intro-progress-track" aria-hidden="true">
        <div className="intro-progress-fill" />
      </div>
      <button type="button" className="intro-skip-btn" onClick={handleSkip}>
        Skip
      </button>
    </div>
  );
}
