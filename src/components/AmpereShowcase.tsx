"use client";

import { useState } from "react";
import {
  AMPERE_BRAND_TRUST,
  AMPERE_ENGINEERING_PILLARS,
  AMPERE_TECH_CARDS,
} from "@/data/ampere";
import {
  ROSE_EV_COMPONENTS,
  ROSE_EV_MODELS,
  RoseEvCategory,
  RoseEvModel,
} from "@/data/roseEvModels";
import { scrollToSection } from "@/lib/scroll";
import "./AmpereShowcase.css";

interface AmpereShowcaseProps {
  onSelectEnquiryModel?: (modelName: string) => void;
}

const CATEGORIES: { id: RoseEvCategory; label: string }[] = [
  { id: "all", label: "All Models (5)" },
  { id: "family", label: "Family" },
  { id: "performance", label: "Performance" },
  { id: "commuter", label: "Commuter" },
];

export default function AmpereShowcase({
  onSelectEnquiryModel,
}: AmpereShowcaseProps) {
  const [category, setCategory] = useState<RoseEvCategory>("all");
  const [activeTechId, setActiveTechId] = useState<string>(
    AMPERE_TECH_CARDS[0].id
  );
  const [modalModel, setModalModel] = useState<RoseEvModel | null>(null);
  const [modalImageIdx, setModalImageIdx] = useState(0);

  const visibleModels =
    category === "all"
      ? ROSE_EV_MODELS
      : ROSE_EV_MODELS.filter((m) => m.category === category);

  const openSpecs = (model: RoseEvModel) => {
    setModalModel(model);
    setModalImageIdx(0);
  };

  const handleEnquire = (modelName: string) => {
    setModalModel(null);
    onSelectEnquiryModel?.(modelName);
    scrollToSection("#enquiry");
  };

  return (
    <div className="ampere-zone" id="ampere-brochure">
      {/* A. Complete PDF EV Models Showcase */}
      <section
        id="ampere-products"
        className="ampere-section"
        aria-label="ROSE EV AMPERE Models"
      >
        <div className="container">
          <div className="ampere-header-row">
            <div>
              <span className="ampere-eyebrow">
                ROSE EV AMPERE · Official PDF Lineup
              </span>
              <h2 className="ampere-title eville-reveal">
                Explore All Ampere Electric Scooters
              </h2>
              <p className="ampere-subtitle">
                Every model from our official catalogues — Magnus Grand Max,
                Magnus Grand, Nexus EX, Reo-80, and X-Vyb.
              </p>
            </div>
            <span className="ampere-claim-tag">Official PDF Catalogues</span>
          </div>

          <div
            className="ampere-filter-bar"
            role="tablist"
            aria-label="Filter EV Models by Category"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={category === cat.id}
                onClick={() => setCategory(cat.id)}
                className={`ampere-filter-btn ${
                  category === cat.id ? "ampere-filter-btn--active" : ""
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="ampere-products-grid">
            {visibleModels.map((model) => (
              <article key={model.id} className="ampere-product-card">
                <div className="ampere-product-media">
                  <img
                    src={model.imageSrc}
                    alt={model.imageAlt}
                    className="ampere-product-img"
                    loading="lazy"
                  />
                </div>
                <div className="ampere-product-body">
                  <div className="ampere-product-name-row">
                    <h3 className="ampere-product-name">{model.name}</h3>
                    <span className="ampere-claim-tag">
                      {model.categoryLabel}
                    </span>
                  </div>
                  <p className="ampere-product-tagline">{model.tagline}</p>

                  <ul className="ampere-bullet-list">
                    {model.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="ampere-card-actions">
                    <button
                      type="button"
                      className="ampere-btn-specs"
                      onClick={() => openSpecs(model)}
                    >
                      View Specs
                    </button>
                    <button
                      type="button"
                      className="ampere-btn-enquire"
                      onClick={() => handleEnquire(model.name)}
                    >
                      Enquire Now
                    </button>
                  </div>

                  {model.footnote && (
                    <p className="ampere-footnote">{model.footnote}</p>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Model Comparison Table */}
          <div
            className="ampere-compare-wrap"
            aria-label="Ampere Model Comparison"
          >
            <table className="ampere-compare-table">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Battery (LFP)</th>
                  <th>IDC Range</th>
                  <th>Top Speed</th>
                  <th>Bootspace</th>
                  <th>Warranty (Battery)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Magnus Grand Max (G Max)</strong>
                  </td>
                  <td>3.0 kWh</td>
                  <td>142 km</td>
                  <td>65 km/h</td>
                  <td>33 L</td>
                  <td>5Y / 75,000 km</td>
                </tr>
                <tr>
                  <td>
                    <strong>Magnus Grand</strong>
                  </td>
                  <td>LFP</td>
                  <td>See Showroom</td>
                  <td>See Showroom</td>
                  <td>Family Seat</td>
                  <td>Up to 5Y / 75,000 km*</td>
                </tr>
                <tr>
                  <td>
                    <strong>Nexus EX</strong>
                  </td>
                  <td>3.0 kWh</td>
                  <td>136 km</td>
                  <td>93 km/h</td>
                  <td>22 L</td>
                  <td>5Y / 75,000 km</td>
                </tr>
                <tr>
                  <td>
                    <strong>Reo-80</strong>
                  </td>
                  <td>LFP</td>
                  <td>See Showroom</td>
                  <td>See Showroom</td>
                  <td>Compact</td>
                  <td>Up to 5Y / 75,000 km*</td>
                </tr>
                <tr>
                  <td>
                    <strong>X-Vyb (Reo Vyb)</strong>
                  </td>
                  <td>1.44 kWh</td>
                  <td>80 km</td>
                  <td>25 km/h</td>
                  <td>24 L</td>
                  <td>3Y / 30,000 km</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* B. Engineering Section */}
      <section
        id="ampere-engineering"
        className="ampere-section ampere-section--charcoal"
        aria-label="Ampere Engineering"
      >
        <div className="container">
          <div className="ampere-header-row">
            <div>
              <span className="ampere-eyebrow">Engineering Excellence</span>
              <h2 className="ampere-title eville-reveal">
                Engineered To Outperform. Outlast. Outshine.
              </h2>
            </div>
            <span className="ampere-claim-tag">Brochure Claims</span>
          </div>

          <div className="ampere-eng-layout">
            <div className="ampere-eng-grid">
              {AMPERE_ENGINEERING_PILLARS.map((pillar) => (
                <article key={pillar.id} className="ampere-eng-card">
                  <span className="ampere-eng-index">{pillar.index}</span>
                  <h3 className="ampere-eng-card-title">{pillar.title}</h3>
                  <ul className="ampere-bullet-list">
                    {pillar.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <figure className="ampere-rider-frame">
              <img
                src={AMPERE_BRAND_TRUST.riderImageSrc}
                alt={AMPERE_BRAND_TRUST.riderImageAlt}
                className="ampere-rider-img"
                loading="lazy"
              />
              <figcaption className="ampere-rider-caption">
                Tested 1 Mn+ Kms, 6 National Records and 1 International Record
                (Brochure Claim).
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* C. Technology Showcase */}
      <section
        id="ampere-technology"
        className="ampere-section"
        aria-label="Ampere Technology Showcase"
      >
        <div className="container">
          <div className="ampere-header-row">
            <div>
              <span className="ampere-eyebrow">Core EV Architecture</span>
              <h2 className="ampere-title eville-reveal">
                Five Pillars of Ampere Technology
              </h2>
              <p className="ampere-subtitle">
                Tap any technology card to inspect verified brochure highlights.
              </p>
            </div>
            <span className="ampere-claim-tag">Verified From Brochure</span>
          </div>

          <div className="ampere-tech-grid">
            {AMPERE_TECH_CARDS.map((card) => {
              const isActive = card.id === activeTechId;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveTechId(card.id)}
                  aria-pressed={isActive}
                  className={`ampere-tech-card ${
                    isActive ? "ampere-tech-card--active" : ""
                  }`}
                >
                  <div className="ampere-tech-media">
                    <img
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      className="ampere-tech-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="ampere-tech-body">
                    <h3 className="ampere-tech-title">{card.title}</h3>
                    <ul className="ampere-bullet-list">
                      {card.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. Genuine Components & Spare Parts */}
      <section
        id="components"
        className="ampere-section ampere-section--charcoal"
        aria-label="Genuine EV Components and Spare Parts"
      >
        <div className="container">
          <div className="ampere-header-row">
            <div>
              <span className="ampere-eyebrow">
                Official Spare Parts Catalogues
              </span>
              <h2 className="ampere-title eville-reveal">
                Genuine EV Components & Hardware
              </h2>
              <p className="ampere-subtitle">
                Authentic motor, controller, cluster, headlamp, and power
                electronics extracted directly from our official parts
                catalogues.
              </p>
            </div>
            <span className="ampere-claim-tag">PDF Spare Parts</span>
          </div>

          <div className="ampere-comp-grid">
            {ROSE_EV_COMPONENTS.map((comp) => (
              <article key={comp.id} className="ampere-comp-card">
                <div className="ampere-comp-media">
                  <img
                    src={comp.imageSrc}
                    alt={comp.imageAlt}
                    className="ampere-comp-img"
                    loading="lazy"
                  />
                </div>
                <div className="ampere-comp-body">
                  <span className="ampere-comp-partno">{comp.partNo}</span>
                  <h3 className="ampere-comp-name">{comp.name}</h3>
                  <p className="ampere-comp-desc">{comp.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. Brand Trust Section */}
      <section
        id="ampere-trust"
        className="ampere-section"
        aria-label="Ampere Brand Trust"
      >
        <div className="container">
          <div className="ampere-trust-box">
            <div className="ampere-trust-copy">
              <div className="ampere-header-row" style={{ marginBottom: 0 }}>
                <div>
                  <span className="ampere-eyebrow">Brand Heritage</span>
                  <h2 className="ampere-title">
                    {AMPERE_BRAND_TRUST.brandTitle}
                  </h2>
                </div>
                <span className="ampere-claim-tag">Official Statement</span>
              </div>

              <p className="ampere-trust-statement">
                &ldquo;{AMPERE_BRAND_TRUST.statement}&rdquo;
              </p>

              <div className="ampere-trust-metrics">
                {AMPERE_BRAND_TRUST.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="ampere-trust-value">{m.value}</div>
                    <div className="ampere-trust-label">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="ampere-towing-banner">
              <img
                src={AMPERE_BRAND_TRUST.towingImageSrc}
                alt={AMPERE_BRAND_TRUST.towingImageAlt}
                className="ampere-towing-img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Specification & Gallery Modal */}
      {modalModel && (
        <div
          className="ampere-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${modalModel.name} specifications`}
          onClick={() => setModalModel(null)}
        >
          <div
            className="ampere-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ampere-modal-top">
              <div>
                <span className="ampere-eyebrow">{modalModel.subtitle}</span>
                <h3 className="ampere-product-name">{modalModel.name}</h3>
              </div>
              <button
                type="button"
                className="ampere-modal-close"
                aria-label="Close specifications"
                onClick={() => setModalModel(null)}
              >
                ✕
              </button>
            </div>

            <div className="ampere-modal-media">
              <img
                src={
                  modalModel.galleryImages?.[modalImageIdx]?.src ||
                  modalModel.imageSrc
                }
                alt={modalModel.imageAlt}
                className="ampere-product-img"
              />
            </div>

            {modalModel.galleryImages && modalModel.galleryImages.length > 1 && (
              <div className="ampere-modal-gallery-pills">
                {modalModel.galleryImages.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    className={`ampere-filter-btn ${
                      modalImageIdx === i ? "ampere-filter-btn--active" : ""
                    }`}
                    onClick={() => setModalImageIdx(i)}
                  >
                    {img.label}
                  </button>
                ))}
              </div>
            )}

            <div className="ampere-modal-spec-grid">
              {modalModel.specs.map((s) => (
                <div key={s.label} className="ampere-modal-spec-item">
                  <div className="ampere-modal-spec-label">{s.label}</div>
                  <div className="ampere-modal-spec-val">{s.value}</div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="ampere-btn-enquire"
              style={{ width: "100%" }}
              onClick={() => handleEnquire(modalModel.name)}
            >
              Enquire About {modalModel.name}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
