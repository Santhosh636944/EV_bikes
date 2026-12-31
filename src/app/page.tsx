import { NAV_LINKS } from "@/data/navigation";
import { COMPANY_INFO, ROSE_EV_MODELS } from "@/data/roseEvModels";
import ElectricFieldCanvas from "@/components/ElectricFieldCanvas";
import HeroSpotlight from "@/components/HeroSpotlight";
import IntroPreloader from "@/components/IntroPreloader";
import RoseEvMain from "@/components/RoseEvMain";
import ShowroomMotion from "@/components/ShowroomMotion";
import SiteHeader from "@/components/SiteHeader";
import "./page.css";

export default function HomePage() {
  return (
    <div className="eville-page">
      <ElectricFieldCanvas />
      <ShowroomMotion />
      <IntroPreloader />
      <SiteHeader />

      <main>
        {/* 1. Flagship Split Hero */}
        <section id="home" className="rose-hero" aria-label="ROSE EV AMPERE Hero">
          <img
            src="/images/rose-hero-pavilion.jpg"
            alt="Minimalist architectural electric vehicle showroom pavilion"
            className="eville-bg-media eville-bg-parallax"
          />
          <div className="rose-hero-scrim" aria-hidden="true" />

          <div className="container rose-hero-grid">
            <div className="rose-hero-copy">
              <span className="eyebrow eville-hero-animate">
                {COMPANY_INFO.name} · {COMPANY_INFO.tagline}
              </span>
              <h1 className="display-headline eville-hero-title eville-hero-animate">
                The Future Rides Electric
              </h1>
              <p className="eville-lead eville-hero-animate">
                Authorized Ampere Electric Mobility showroom by Greaves Electric
                Mobility — explore Magnus Grand Max, Magnus Grand, Nexus EX,
                Reo-80, and X-Vyb.
              </p>

              <div className="eville-hero-actions eville-hero-animate">
                <a href="#ampere-products" className="eville-btn-primary">
                  Explore EV Models
                </a>
                <a href="#enquiry" className="eville-btn-secondary">
                  Book Test Ride
                </a>
              </div>

              <div className="eville-hero-stats eville-hero-animate">
                <div>
                  <div className="eville-stat-value">142 km</div>
                  <div className="eville-stat-label">Magnus G Max IDC</div>
                </div>
                <div>
                  <div className="eville-stat-value">93 km/h</div>
                  <div className="eville-stat-label">Nexus EX Speed</div>
                </div>
                <div>
                  <div className="eville-stat-value">5Y / 75k</div>
                  <div className="eville-stat-label">LFP Warranty*</div>
                </div>
              </div>
            </div>

            <div className="eville-hero-animate">
              <HeroSpotlight />
            </div>
          </div>
        </section>

        {/* 2. Heritage Strip */}
        <section
          id="offers"
          className="eville-section--accent"
          aria-label="ROSE EV AMPERE Highlights"
        >
          <div className="container eville-offers-marquee">
            <span>165 Years of Greaves Engineering Excellence</span>
            <span>·</span>
            <span>17 Years of EV Pioneering</span>
            <span>·</span>
            <span>Trust of 3L+ Happy Families</span>
          </div>
        </section>

        {/* 3. Models, Comparison, Engineering, Tech, Components, Heritage & Enquiry */}
        <RoseEvMain />
      </main>

      {/* 4. Footer */}
      <footer
        id="contact"
        className="rose-footer"
        aria-label="Footer and Showroom Contact"
      >
        <div className="container eville-section-inner">
          <div className="eville-footer-brand">
            <img
              src={COMPANY_INFO.logoSrc}
              alt={COMPANY_INFO.name}
              className="eville-footer-logo"
              loading="lazy"
            />
            <div>
              <span className="eyebrow">{COMPANY_INFO.name}</span>
              <h2 className="display-headline eville-section-title">
                Drive Green, Live Clean.
              </h2>
            </div>
          </div>
          <p className="eville-lead">
            {COMPANY_INFO.dealershipName} · {COMPANY_INFO.address}. Call{" "}
            {COMPANY_INFO.phones.join(" / ")} to book your test ride.
          </p>

          <div className="eville-footer-grid">
            <div>
              <h3 className="eyebrow">Navigation</h3>
              <ul className="eville-footer-links">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow">Ampere Models</h3>
              <ul className="eville-footer-links">
                {ROSE_EV_MODELS.map((m) => (
                  <li key={m.id}>
                    <a href="#ampere-products">{m.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
