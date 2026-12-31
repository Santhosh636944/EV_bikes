"use client";

import { useState } from "react";
import { ROSE_EV_MODELS } from "@/data/roseEvModels";
import "./HeroSpotlight.css";

export default function HeroSpotlight() {
  const [activeId, setActiveId] = useState(ROSE_EV_MODELS[0].id);

  const current =
    ROSE_EV_MODELS.find((m) => m.id === activeId) || ROSE_EV_MODELS[0];

  return (
    <div className="hero-spotlight" aria-label="Featured Ampere Models">
      <div className="hero-spotlight-tabs" role="tablist">
        {ROSE_EV_MODELS.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={m.id === current.id}
            onClick={() => setActiveId(m.id)}
            className={`hero-spotlight-tab ${
              m.id === current.id ? "hero-spotlight-tab--active" : ""
            }`}
          >
            {m.name}
          </button>
        ))}
      </div>

      <div className="hero-spotlight-stage">
        <img
          src={current.imageSrc}
          alt={current.imageAlt}
          className="hero-spotlight-img"
        />
      </div>

      <div className="hero-spotlight-meta">
        <div>
          <div className="hero-spotlight-name">{current.name}</div>
          <div className="hero-spotlight-sub">{current.subtitle}</div>
        </div>
        <a href="#ampere-products" className="hero-spotlight-link">
          View All 5 Models
        </a>
      </div>
    </div>
  );
}
