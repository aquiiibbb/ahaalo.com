import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import banner from "../assets/service.webp";
import bannerM from "../assets/service-m.webp";
import usePageMeta from "../hooks/usePageMeta";
import "./services.css";
import BrandLogo from "../Components/BrandLogos";

const ico = (children) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const services = [
  {
    icon: ico(<><rect x="3" y="3" width="18" height="14" rx="2" /><path d="M8 21h8M12 17v4M7 12l3-3 3 2 4-5" /></>),
    tab: "pms",
    title: "Cloud Property Management System",
    desc: "Complete hotel operations management from check-in to billing with real-time reporting and guest management.",
    features: ["Front Desk Operations", "Inventory Management", "Billing & Invoicing", "Housekeeping Module", "Real-time Dashboards"],
  },
  {
    icon: ico(<><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4" /></>),
    tab: "engine",
    title: "Direct Booking Engine",
    desc: "Commission-free booking system integrated with payment gateways for direct reservations on your website.",
    features: ["Mobile Responsive", "Payment Gateway Integration", "Instant Confirmations", "SMS/WhatsApp Vouchers", "Direct Revenue"],
  },
  {
    icon: ico(<><path d="M17 1l4 4-4 4" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><path d="M7 23l-4-4 4-4" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></>),
    tab: "channel",
    title: "Channel Manager (OTA Sync)",
    desc: "Real-time 2-way distribution engine connecting your room inventory with major online travel agencies to prevent overbookings.",
    features: ["Instant 2-Way Sync", "Zero Overbooking Risk", "Pooled Inventory Control", "Bulk Rate Management", "Real-Time Cancellations"],
  },
  {
    icon: ico(<><rect x="2" y="4" width="20" height="14" rx="2" /><path d="M8 22h8M12 18v4M6 9l-2 2 2 2M18 9l2 2-2 2M13 8l-2 6" /></>),
    tab: "website",
    title: "Website Development",
    desc: "Custom, fast and SEO-friendly websites for your hotel that showcase your property and turn visitors into direct bookings.",
    features: ["Custom Hotel Website Design", "SEO Optimized", "Fast & Mobile Responsive", "Booking Engine Ready", "Maintenance & Support"],
  },
];

const channels = [
  { name: "Booking.com", type: "OTA channel" },
  { name: "Agoda", type: "OTA channel" },
  { name: "Airbnb", type: "OTA channel" },
  { name: "Expedia", type: "OTA channel" },
];

function Services() {
  usePageMeta({
    title: "Hotel software services",
    description: "Cloud PMS, channel manager, direct booking engine and hotel website development from one team and one platform.",
    path: "/services",
  });
  const gridRef = useRef(null);

  // Mobile only: auto-scroll the service cards, loop back to first card at the end
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    let paused = false;
    let resumeTimer;

    const tick = () => {
      if (paused || window.innerWidth > 640) return;
      const card = el.querySelector(".service-card-full");
      if (!card) return;
      const gap = parseFloat(getComputedStyle(el).columnGap) || 14;
      const step = card.offsetWidth + gap;
      const max = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= max - 5) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollTo({ left: Math.min(el.scrollLeft + step, max), behavior: "smooth" });
      }
    };

    const pause = () => {
      paused = true;
      clearTimeout(resumeTimer);
    };

    const resume = () => {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        paused = false;
      }, 4000);
    };

    const id = setInterval(tick, 3000);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchend", resume, { passive: true });

    return () => {
      clearInterval(id);
      clearTimeout(resumeTimer);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", resume);
    };
  }, []);

  return (
    <main className="page services-page">
      <header className="page-hero">
        <div className="container">
          <div className="inner">
            <span className="eyebrow">Our services</span>
            <h1>Complete hospitality management, powered by technology</h1>
            <p>From property management to multi-channel distribution, one team and one platform.</p>
          </div>
          <figure className="hero-media">
            <picture>
              <source media="(max-width: 640px)" srcSet={bannerM} />
              <img src={banner} alt="Receptionist checking in a guest using the A Haalo front desk tablet" width="1600" height="588" decoding="async" />
            </picture>
          </figure>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Our complete suite of services</h2>
            <p>From property management to multi-channel distribution, we&rsquo;ve got you covered.</p>
          </div>

          <div className="sv-grid" ref={gridRef}>
            {services.map((s) => (
              <article key={s.title} className="service-card-full">
                <span className="sv-icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p className="sv-desc">{s.desc}</p>
                <ul>
                  {s.features.map((f) => (
                    <li key={f}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to={{ pathname: "/", hash: `#${s.tab}` }} className="sv-link" aria-label={`Learn more about ${s.title}`}>
                  Learn more
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="container">
          <div className="section-head">
            <h2>Seamless OTA integrations</h2>
            <p>Connect your hotel with worldwide booking platforms instantly.</p>
          </div>
          <div className="sv-channels">
            {channels.map((c) => (
              <div key={c.name} className="sv-channel">
                <BrandLogo name={c.name} />
                <span>{c.type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to supercharge your hotel operations?</h2>
            <p>Get in touch today to schedule a demo and explore tailor-made solutions for your property.</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary">Schedule demo</Link>
              <Link to="/contact" className="btn btn-outline">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Services;
