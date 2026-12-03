import React from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";
import "./integration.css";
import BrandLogo from "../Components/BrandLogos";
import banner from "../assets/intigration.webp";
import bannerM from "../assets/intigration-m.webp";

const sections = [
  {
    id: "ota",
    title: "OTA integration",
    sub: "Two-way, real-time sync of rooms, rates and restrictions with the world's top travel platforms, so a room sold anywhere closes everywhere.",
    items: [
      { name: "Booking.com", label: "OTA channel", desc: "Live availability, rate plans and reservations synced both ways." },
      { name: "Agoda", label: "OTA channel", desc: "Instant inventory updates and automatic booking import." },
      { name: "Airbnb", label: "OTA channel", desc: "Calendar, pricing and reservation sync with zero double bookings." },
      { name: "Expedia", label: "OTA channel", desc: "Centralized rate and restriction control from one dashboard." },
    ],
  },
  {
    id: "payments",
    title: "Payment gateway integration",
    sub: "Secure, PCI-compliant payment collection for your direct booking engine, front desk and guest folios.",
    items: [
      { name: "Fortis", label: "Payment gateway", desc: "Card payments, deposits and refunds posted straight to the folio." },
      { name: "Stripe", label: "Payment gateway", desc: "Online checkout, pre-payments and secure card-on-file billing." },
    ],
  },
  {
    id: "accounting",
    title: "Accounting software integration",
    sub: "Push invoices, tax entries, and daily revenue to your books automatically. No double data entry, no month-end rush.",
    items: [
      { name: "Tally", label: "Accounting software", desc: "Sales vouchers, tax ledgers and receipts exported in Tally-ready format." },
      { name: "QuickBooks", label: "Accounting software", desc: "Invoices, payments and revenue summaries synced to QuickBooks." },
    ],
  },
];

function Integration() {
  usePageMeta({
    title: "Integrations | OTAs, payments and accounting",
    description: "Connect A Haalo with Booking.com, Agoda, Airbnb, Expedia, payment gateways and accounting tools in real time.",
    path: "/integration",
  });
  return (
    <main className="page integration-page">
      <header className="page-hero">
        <div className="container">
          <div className="inner">
            <span className="eyebrow">Integrations</span>
            <h1>Connect A Haalo with everything you already use</h1>
            <p>Channels, payments and accounting, connected to your PMS so nothing is typed in twice.</p>
          </div>
          <figure className="hero-media">
            <picture>
              <source media="(max-width: 640px)" srcSet={bannerM} />
              <img src={banner} alt="Hotel operations dashboard on a tablet with OTA channels connected to the A Haalo hub" width="1600" height="588" decoding="async" />
            </picture>
          </figure>
        </div>
      </header>

      {sections.map((sec, idx) => (
        <section key={sec.id} id={sec.id} className={`section ${idx % 2 === 0 ? "" : "tint"}`}>
          <div className="container">
            <div className="section-head">
              <h2>{sec.title}</h2>
              <p>{sec.sub}</p>
            </div>
            <div className={`ig-grid ig-grid-${sec.items.length}`}>
              {sec.items.map((it) => (
                <article className="ig-card" key={it.name}>
                  <div className="ig-logo"><BrandLogo name={it.name} /></div>
                  <span className="ig-label">{it.label}</span>
                  <p>{it.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="cta-band">
        <div className="container">
          <div className="cta-box">
            <h2>Need a different integration?</h2>
            <p>Tell us what your hotel uses and we will help you connect it.</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary">Talk to our team</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Integration;
