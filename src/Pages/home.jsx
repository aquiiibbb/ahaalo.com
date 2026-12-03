import React, { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";
import "./home.css";
import hubLogo from "../assets/hub-mark.png";
import BrandLogo from "../Components/BrandLogos";
import heroVideo from "../assets/homebg.mp4";
import heroPoster from "../assets/homebg-poster.jpg";
import pmsTapeChart from "../assets/claudepms-tapechart.jpg";
import pmsTapeChartDark from "../assets/claudepms-tapechart-dark.jpg";
import channelRatesImg from "../assets/channel-rates-matrix.webp";
import channelBulkImg from "../assets/channel-bulk-matrix.webp";
import bookingImg from "../assets/booking-engine-preview.webp";
import elovaaLogo from "../assets/elovaa.png";
import trueNesterLogo from "../assets/truenester.png";
import helloRoyerLogo from "../assets/helloroyer.png";

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);
const Cross = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

const stats = [
  { value: "30 sec", label: "Guest check-in" },
  { value: "0%", label: "Commission on direct bookings" },
  { value: "99.98%", label: "Platform uptime" },
  { value: "24/7", label: "Phone & WhatsApp support" },
];

const TAB_IDS = ["pms", "channel", "engine", "website"];
const HERO_MEDIA_QUERY = "(max-width: 768px), (prefers-reduced-motion: reduce)";

/*
  Hero video plays only on larger screens without reduced-motion. On phones/tablets-portrait,
  or when the visitor prefers reduced motion, only the poster image is shown and the 2 MB video is never requested.
*/
function HeroMedia() {
  const [playVideo, setPlayVideo] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return !window.matchMedia(HERO_MEDIA_QUERY).matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia(HERO_MEDIA_QUERY);
    const update = () => setPlayVideo(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return playVideo ? (
    <video src={heroVideo} poster={heroPoster} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
  ) : (
    <img src={heroPoster} alt="" width="1600" height="800" decoding="async" fetchPriority="high" />
  );
}

const partners = ["Booking.com", "Agoda", "Airbnb", "Expedia", "Stripe", "Fortis", "QuickBooks", "Tally"];

const productTabs = [
  {
    id: "pms",
    title: "Cloud PMS",
    tagline: "Centralize hotel operations",
    desc: "Instant 30-second guest check-ins, automated night audits, housekeeping tracking, and error-free automated tax & folio billing.",
    bullets: [
      "Front-desk digital check-in & automated folios",
      "Live room inventory status & housekeeping boards",
      "Daily night audit reports & revenue leak alerts",
    ],
  },
  {
    id: "channel",
    title: "Channel Manager",
    tagline: "Instant 2-way OTA synchronization",
    desc: "Synchronize inventory and tariffs across Booking.com, Airbnb, VRBO, Agoda, and Expedia with zero double bookings.",
    bullets: [
      "100% prevention of double bookings across channels",
      "Instant 2-way pooled inventory updates",
      "Single-click bulk rate & restriction management",
    ],
  },
  {
    id: "engine",
    title: "Direct Booking Engine",
    tagline: "0% commission direct conversions",
    desc: "Transform website visitors into paid direct reservations with integrated Apple Pay, credit cards, and instant confirmation alerts.",
    bullets: [
      "Zero commission on direct reservations",
      "Integrated Apple Pay, credit cards, and secure payment gateways",
      "Automated booking confirmation with Google Maps location",
    ],
  },
  {
    id: "website",
    title: "Website Development",
    tagline: "High-converting hotel websites",
    desc: "Custom-crafted, lightning-fast hotel websites designed to elevate your brand presence and drive direct, commission-free reservations.",
    bullets: [
      "Mobile-first, conversion-optimized hotel design",
      "Integrated direct booking engine & secure checkout",
      "Local SEO-optimized to outrank OTAs on Google",
    ],
  },
];

const pmsSlides = [
  { title: "Tape chart (light)", image: pmsTapeChart, alt: "A Haalo Cloud PMS tape chart in light mode" },
  { title: "Tape chart (dark)", image: pmsTapeChartDark, alt: "A Haalo Cloud PMS tape chart in dark mode" },
];
const channelSlides = [
  { title: "Rate & restrictions matrix", image: channelRatesImg, alt: "A Haalo Channel Manager rate and restrictions matrix" },
  { title: "Bulk update restrictions", image: channelBulkImg, alt: "A Haalo Channel Manager bulk update restrictions modal" },
];
const clientWebsites = [
  {
    name: "Elovaa",
    url: "https://elovaa.com",
    logo: elovaaLogo,
    w: 407,
    h: 164,
    desc: "Luxury beauty academy & brand web platform designed for fast mobile booking and high conversion.",
  },
  {
    name: "True Nester",
    url: "https://www.truenester.com/",
    logo: trueNesterLogo,
    w: 477,
    h: 93,
    desc: "The Property Perfection: premium vacation stays with direct booking integration and Google local SEO.",
  },
  {
    name: "Hello Royer",
    url: "https://helloroyer.com",
    logo: helloRoyerLogo,
    w: 342,
    h: 121,
    desc: "Modern hospitality & dining experience with instant online reservations and automated guest confirmations.",
  },
];

const comparison = [
  { old: "Desktop software tied to one front-desk computer", now: "100% cloud-based: run operations from your mobile or laptop" },
  { old: "Manual OTA updates that lead to overbookings", now: "Sub-second 2-way OTA sync prevents double bookings" },
  { old: "Commission paid on every online reservation", now: "Direct website booking engine with 0% commission" },
  { old: "Night audits done by hand, errors found later", now: "Automated daily night audits with instant owner WhatsApp alerts" },
  { old: "Support only when a technician is available", now: "24/7 dedicated support via phone and WhatsApp" },
];

const steps = [
  {
    title: "Inventory & rate mapping",
    text: "Our specialists import your room categories, rate tiers, and existing bookings directly into your cloud PMS.",
  },
  {
    title: "Channel manager & gateways",
    text: "We connect your Booking.com, Airbnb, VRBO, and payment gateways with instant real-time sync and security.",
  },
  {
    title: "Staff training & live launch",
    text: "Your team receives a tailored 45-minute live walkthrough, and operations switch over with 24/7 dedicated assistance.",
  },
];

const faqs = [
  {
    q: "How long does it take to switch from our existing PMS to A Haalo?",
    a: "Our onboarding team migrates all room categories, rate cards, and existing bookings within 24 to 48 hours without any downtime.",
  },
  {
    q: "Do you take any commission on direct website bookings?",
    a: "No. Unlike third-party aggregators, Haalo charges zero commission on bookings made through your direct booking engine.",
  },
  {
    q: "Is training provided for our front desk and accounts staff?",
    a: "Yes. Every setup includes personalized live video training, role-based workflows, and 24/7 support via WhatsApp and phone.",
  },
  {
    q: "Can we manage multiple properties from one single master dashboard?",
    a: "Yes. Our multi-property module allows hotel owners to monitor occupancy, billing, and staff performance across multiple properties from one login.",
  },
];

function Dots({ count, active, onSelect, labels }) {
  return (
    <div className="slide-dots">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          className={active === i ? "active" : ""}
          onClick={() => onSelect(i)}
          aria-label={labels[i]}
        />
      ))}
    </div>
  );
}

function Home() {
  usePageMeta({
    title: "Let's Go Smart with A Haalo System | Cloud hotel PMS",
    description: "A Haalo is a cloud hotel PMS with a 2-way channel manager and a zero-commission direct booking engine. Book a free demo.",
    path: "/",
  });
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#", "");
      if (["pms", "channel", "engine", "website"].includes(hash)) return hash;
    }
    return "pms";
  });
  const location = useLocation();
  const [openFaq, setOpenFaq] = useState(0);
  const [siteSlide, setSiteSlide] = useState(0);
  const [pmsSlide, setPmsSlide] = useState(0);
  const [channelSlide, setChannelSlide] = useState(0);

  useEffect(() => {
    const map = {
      pms: [setPmsSlide, pmsSlides.length],
      channel: [setChannelSlide, channelSlides.length],
      website: [setSiteSlide, clientWebsites.length],
    };
    if (!map[activeTab]) return;
    const [setter, len] = map[activeTab];
    const t = setInterval(() => setter((p) => (p + 1) % len), 3500);
    return () => clearInterval(t);
  }, [activeTab]);

  const scrollToDock = useCallback(() => {
    setTimeout(() => {
      const el = document.getElementById("product-dock-section");
      if (el) {
        const top = el.getBoundingClientRect().top + window.pageYOffset - 90;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 100);
  }, []);

  // Arriving from another page (or clicking a link) with /#pms, /#channel, /#engine or /#website
  useEffect(() => {
    const id = location.hash.replace("#", "");
    if (TAB_IDS.includes(id)) {
      setActiveTab(id);
      scrollToDock();
    }
  }, [location.hash, location.key, scrollToDock]);

  useEffect(() => {
    const onSwitch = (e) => {
      if (e.detail) {
        setActiveTab(e.detail);
        scrollToDock();
      }
    };
    window.addEventListener("haalo_switch_product_tab", onSwitch);
    return () => window.removeEventListener("haalo_switch_product_tab", onSwitch);
  }, [scrollToDock]);

  const tab = productTabs.find((t) => t.id === activeTab);
  const site = clientWebsites[siteSlide];

  return (
    <main className="home">
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-pill">
              <span className="hero-pill-dot" /> Cloud PMS for hotels &amp; resorts
            </span>
            <h1>Let&rsquo;s go smart with the A Haalo PMS system</h1>
            <p>
              Run your front desk, sync every OTA in real time, and take direct bookings with zero commission, all
              from one cloud platform your whole team can use in 30 minutes.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">Book a free demo</Link>
              <Link to="/features" className="btn btn-outline">Explore features</Link>
            </div>
            <ul className="hero-checks">
              <li><Check /> No credit card required</li>
              <li><Check /> 14-day trial access</li>
              <li><Check /> Free migration</li>
            </ul>
          </div>

          <div className="hero-visual">
            <div className="hero-frame">
              <HeroMedia />
            </div>
          </div>
        </div>

        <div className="container">
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="partners" aria-label="Integrations">
        <div className="container">
          <p className="partners-label">Connects with the platforms you already use</p>
          <ul className="partners-list">
            {partners.map((p) => (
              <li key={p}><BrandLogo name={p} /></li>
            ))}
          </ul>
        </div>
      </section>

      {/* PRODUCT DOCK */}
      <section id="product-dock-section" className="section tint">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The platform</span>
            <h2>Everything your property needs, in one place</h2>
            <p>Four connected products that replace a stack of disconnected tools.</p>
          </div>

          <div className="dock">
            <div className="dock-tabs" role="tablist">
              {productTabs.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={activeTab === t.id}
                  className={`dock-tab ${activeTab === t.id ? "active" : ""}`}
                  onClick={() => setActiveTab(t.id)}
                >
                  {t.title}
                </button>
              ))}
            </div>

            <div className="dock-card" key={tab.id}>
              <div className="dock-text">
                <span className="eyebrow">{tab.tagline}</span>
                <h3>{tab.title}</h3>
                <p>{tab.desc}</p>
                <ul>
                  {tab.bullets.map((b) => (
                    <li key={b}>
                      <span className="tick"><Check /></span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="dock-link">
                  See this module in a live demo
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </Link>
              </div>

              <div className="dock-media">
                <div className="browser">
                  <div className="browser-bar">
                    <span className="browser-dots"><i /><i /><i /></span>
                    {activeTab === "website" && (
                      <>
                        <span className="browser-url">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                          {site.url.replace(/^https?:\/\//, "")}
                        </span>
                        <a href={site.url} target="_blank" rel="noopener noreferrer" className="browser-visit">Visit site</a>
                      </>
                    )}
                  </div>

                  <div className="browser-body">
                    {activeTab === "pms" && (
                      <>
                        <img key={pmsSlide} src={pmsSlides[pmsSlide].image} alt={pmsSlides[pmsSlide].alt} width="1600" height="820" decoding="async" className="fade-in" />
                        <Dots count={pmsSlides.length} active={pmsSlide} onSelect={setPmsSlide} labels={pmsSlides.map((s) => s.title)} />
                      </>
                    )}
                    {activeTab === "channel" && (
                      <>
                        <img key={channelSlide} src={channelSlides[channelSlide].image} alt={channelSlides[channelSlide].alt} width="1600" height="820" decoding="async" className="fade-in" />
                        <Dots count={channelSlides.length} active={channelSlide} onSelect={setChannelSlide} labels={channelSlides.map((s) => s.title)} />
                      </>
                    )}
                    {activeTab === "engine" && (
                      <img src={bookingImg} alt="A Haalo Direct Booking Engine interface" width="1600" height="960" decoding="async" />
                    )}
                    {activeTab === "website" && (
                      <div className="site-slide fade-in" key={site.name}>
                        <div className="site-logo-box">
                          <img src={site.logo} alt={`${site.name} logo`} width={site.w} height={site.h} />
                        </div>
                        <h4>{site.name}</h4>
                        <p>{site.desc}</p>
                        <Dots count={clientWebsites.length} active={siteSlide} onSelect={setSiteSlide} labels={clientWebsites.map((s) => `Go to ${s.name}`)} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REAL-TIME SYNC */}
      <section className="section">
        <div className="container sync-grid">
          <div className="orbit" aria-hidden="true">
            <span className="orbit-ring r1" />
            <span className="orbit-ring r2" />
            <span className="orbit-ring r3" />
            <div className="orbit-hub"><img src={hubLogo} alt="" width="256" height="256" /></div>
            <div className="orbit-rotator">
              <div className="orbit-slot top"><div className="orbit-card"><BrandLogo name="Airbnb" /> <Check /></div></div>
              <div className="orbit-slot right"><div className="orbit-card"><BrandLogo name="Expedia" /> <Check /></div></div>
              <div className="orbit-slot bottom"><div className="orbit-card"><BrandLogo name="Booking.com" /> <Check /></div></div>
              <div className="orbit-slot left"><div className="orbit-card"><BrandLogo name="Agoda" /> <Check /></div></div>
            </div>
          </div>

          <div className="sync-copy">
            <span className="eyebrow">Real-time synchronization</span>
            <h2>One system, total control</h2>
            <p>
              Automate your inventory across all channels. When a room sells on Booking.com, Agoda, Expedia, or your
              direct booking engine, availability instantly updates across all platforms in real time.
            </p>
            <ul>
              <li><span className="tick"><Check /></span> Sub-second 2-way pooled inventory updates</li>
              <li><span className="tick"><Check /></span> 100% eradication of double bookings</li>
              <li><span className="tick"><Check /></span> Centralized price &amp; restriction control</li>
            </ul>
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="section tint">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why hotels switch</span>
            <h2>Why hoteliers replace legacy desktop systems with A Haalo</h2>
            <p>Traditional setups cause overbookings, human errors, and revenue leakage.</p>
          </div>

          <div className="compare">
            <div className="compare-head">
              <span>Legacy desktop systems</span>
              <span>The A Haalo cloud way</span>
            </div>
            {comparison.map((row) => (
              <div className="compare-row" key={row.now}>
                <div className="compare-old"><span className="mark mark-x"><Cross /></span>{row.old}</div>
                <div className="compare-new"><span className="mark mark-ok"><Check /></span>{row.now}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ONBOARDING */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Quick onboarding</span>
            <h2>Go live in 3 simple steps</h2>
            <p>No complex IT setup or local servers required.</p>
          </div>

          <ol className="steps">
            {steps.map((s, i) => (
              <li className="step" key={s.title}>
                <span className="step-num">{i + 1}</span>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tint">
        <div className="container faq-wrap">
          <div className="section-head left">
            <span className="eyebrow">Frequently asked</span>
            <h2>Common questions about switching</h2>
            <p>Everything you need to know about getting started with Haalo.</p>
          </div>

          <div className="faq-list">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className={`faq ${open ? "open" : ""}`}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                  >
                    <span>{f.q}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </button>
                  <div className="faq-a"><div><p>{f.a}</p></div></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to modernize your hotel operations?</h2>
            <p>Experience effortless check-ins, zero double bookings, and higher direct profit margins from one unified system.</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary">Book a free 15-min demo</Link>
              <a href="https://wa.me/917225962759" target="_blank" rel="noreferrer" className="btn btn-outline">Chat on WhatsApp</a>
            </div>
            <p className="cta-note">No credit card required &middot; 14-day instant trial access</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
