import React, { useState } from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";
import "./features.css";
import smartRoom from "../assets/features-hotel-smart-room.webp";
import smartRoomM from "../assets/features-hotel-smart-room-m.webp";

const featureList = [
  {
    id: "scanner",
    category: "automation",
    tag: "SMART RECEPTION",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
        <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
        <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
        <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
        <line x1="7" y1="12" x2="17" y2="12"></line>
        <rect x="7" y="7" width="10" height="10" rx="1"></rect>
      </svg>
    ),
    title: "Smart ID & Passport Scanner",
    desc: "Scan guest Passports, Driver's Licenses, and National ID cards in under 2 seconds. Built-in OCR auto-populates guest name, nationality, ID number, and date of birth straight into the folio.",
    highlights: [
      "99.8% accurate OCR optical character extraction",
      "Instant auto-fill into PMS guest registration card",
      "Compliant digital photo & doc archival for police verification",
      "Compatible with mobile cameras, webcams & flatbed scanners",
    ],
  },
  {
    id: "signature",
    category: "automation",
    tag: "PAPERLESS FRONT DESK",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 19v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
        <path d="M18 11l2 2 4-4"></path>
      </svg>
    ),
    title: "Digital Guest E-Signature",
    desc: "Eliminate printed paper forms completely. Guests review registration cards, house rules, and room tariffs on an iPad, mobile phone, or desk touchscreen and sign digitally in seconds.",
    highlights: [
      "Legally valid digital signature on electronic GRCs",
      "Touchscreen, tablet & mobile web-based signing via QR code",
      "Auto-attached signed PDF folio preserved with reservation",
      "Zero printing, stationery filing, or physical paper storage",
    ],
  },
  {
    id: "audit",
    category: "automation",
    tag: "FINANCIAL ROLLOVER",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    ),
    title: "Automated Night Audit Engine",
    desc: "Close the hotel business day smoothly without system downtime or front desk freezes. Automatically post room rates, compute sales & lodging taxes, roll over dates, and email daily manager summaries.",
    highlights: [
      "Scheduled 100% automated or 1-click manual rollover",
      "Zero downtime — check in late-night arrivals uninterrupted",
      "Automatic room tariff, meal plan & tax charge posting",
      "Generates Manager Flash, Daily Revenue & Ledger reports",
    ],
  },
  {
    id: "email",
    category: "messaging",
    tag: "GUEST OUTREACH",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
      </svg>
    ),
    title: "Automated Email & E-Invoicing",
    desc: "Deliver personalized, beautifully branded booking confirmations, pre-arrival welcome guides, digital tax invoices & itemized folios, and post-stay review requests directly from your hotel domain.",
    highlights: [
      "Automated booking confirmation with PDF booking voucher",
      "Pre-arrival welcome emails featuring upsells & airport pickups",
      "Instant itemized, tax-compliant checkout folios sent to guest email",
      "Automated post-stay Google & TripAdvisor review requests",
    ],
  },
  {
    id: "sms",
    category: "messaging",
    tag: "GUEST SMS ALERTS",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
        <line x1="12" y1="18" x2="12.01" y2="18"></line>
      </svg>
    ),
    title: "Automated Guest SMS Alerts",
    desc: "Send instant automated SMS notifications to guest mobile numbers for booking confirmation, arrival instructions, room-ready status, and digital payment receipts.",
    highlights: [
      "Instant automated SMS booking confirmation & OTP alerts",
      "Automated 'Room Is Ready' notification sent on room inspection",
      "Fast digital payment collection links sent via SMS",
      "Zero data network dependency — delivered straight to mobile",
    ],
  },
  {
    id: "checkin",
    category: "frontdesk",
    tag: "FAST-TRACK ARRIVAL",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
        <polyline points="10 17 15 12 10 7"></polyline>
        <line x1="15" y1="12" x2="3" y2="12"></line>
      </svg>
    ),
    title: "Express Check-In & Check-Out",
    desc: "Reduce lobby queue times from 5 minutes down to 30 seconds. Seamless keycard encoder synchronization, early check-in tariff rules, split folios, and fast checkout settlement.",
    highlights: [
      "Sub-30-second contactless guest check-in workflow",
      "RFID & magnetic key card encoder synchronization",
      "Automatic early check-in and late checkout surcharge calculation",
      "Split folios for room tariffs, restaurant dining & incidentals",
    ],
  },
  {
    id: "roomblock",
    category: "inventory",
    tag: "INVENTORY LOCK",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
      </svg>
    ),
    title: "Room Block & Out-of-Order (OOO)",
    desc: "Block rooms instantly for scheduled maintenance, plumbing repairs, deep sanitization, or VIP holds. Availability freezes immediately across all connected OTAs to eliminate accidental bookings.",
    highlights: [
      "Out-of-Order (OOO) and Out-of-Service (OOS) management",
      "Custom maintenance tagging (HVAC, Electrical, Plumbing, Painting)",
      "Instant OTA channel inventory block preventing overbooking",
      "Automatic release back to available room rack upon clearance",
    ],
  },
  {
    id: "cancel",
    category: "inventory",
    tag: "POLICY CONTROL",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="15" y1="9" x2="9" y2="15"></line>
        <line x1="9" y1="9" x2="15" y2="15"></line>
      </svg>
    ),
    title: "1-Click Cancellation & Refund Engine",
    desc: "Process reservation cancellations and refunds effortlessly. The system automatically evaluates hotel cancellation window rules, computes penalties, and triggers payment gateway refunds.",
    highlights: [
      "Automated cancellation policy enforcement & fee calculation",
      "1-Click refund processing through integrated payment gateways",
      "Sub-second room inventory release back to OTAs in < 1 second",
      "Instant cancellation vouchers sent via automated email & SMS",
    ],
  },
  {
    id: "housekeeping",
    category: "frontdesk",
    tag: "STAFF COORDINATION",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
      </svg>
    ),
    title: "Real-Time Housekeeping Management",
    desc: "Live room cleaning status tracking (Clean, Dirty, Inspected, Touch-Up). Housekeepers update status in real time from mobile devices, instantly alerting the front desk when rooms are ready.",
    highlights: [
      "Live visual color-coded room status on Tape Chart",
      "Mobile-friendly interface for housekeeping staff",
      "Housekeeper task assignment with cleaning timer logs",
      "Maintenance damage logging with photo attachment",
    ],
  },
  {
    id: "rates",
    category: "inventory",
    tag: "YIELD & REVENUE",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"></line>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
      </svg>
    ),
    title: "Dynamic Rates & Meal Plan Matrix",
    desc: "Configure multi-tier tariffs, seasonal rate multipliers, and all standard hotel meal plans (EP, CP, MAP, AP). Set minimum length of stay and stop-sells across all channels in one click.",
    highlights: [
      "Full support for meal plans: EP (Room Only), CP, MAP, AP",
      "Extra adult, child & extra bed automatic tariff calculations",
      "Minimum Stay (MinLOS) & Stop-Sell restriction controls",
      "Dynamic rate rules for weekend, festival & peak holiday dates",
    ],
  },
];
const categories = [
  { id: "all", label: "All Features" },
  { id: "automation", label: "Smart Automation (Audit/Scan/Sign)" },
  { id: "messaging", label: "Guest Messaging (Email & SMS)" },
  { id: "frontdesk", label: "Front Desk & Operations" },
  { id: "inventory", label: "Inventory & Policies" },
];
function Features() {
  usePageMeta({
    title: "Features | Hotel PMS, channel manager and booking engine",
    description: "Explore A Haalo features: front desk, housekeeping, night audit, 2-way OTA sync, direct bookings, billing and reports.",
    path: "/features",
  });
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? featureList
      : featureList.filter((f) => f.category === activeCategory);

  return (
    <main className="page features-page">
      <header className="page-hero">
        <div className="container">
          <div className="inner">
            <span className="eyebrow">Features</span>
            <h1>Built for modern hoteliers, engineered for flawless hospitality</h1>
            <p>
              From the moment a guest books to the day they check out, every step is automated, tracked and
              synchronized across your channels.
            </p>
          </div>
          <figure className="hero-media">
            <picture>
              <source media="(max-width: 640px)" srcSet={smartRoomM} />
              <img src={smartRoom} alt="Guest receiving an SMS and email confirmation on a smartphone inside a hotel room" width="1376" height="766" decoding="async" />
            </picture>
          </figure>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="ft-filters" role="tablist" aria-label="Feature categories">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`ft-filter ${activeCategory === cat.id ? "active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="ft-grid">
            {filtered.map((feat) => (
              <article className="ft-card" key={feat.id}>
                <div className="ft-card-top">
                  <span className="ft-icon">{feat.icon}</span>
                  <span className="ft-tag">{feat.tag.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase())}</span>
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
                <ul>
                  {feat.highlights.map((h) => (
                    <li key={h}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to supercharge your hotel operations?</h2>
            <p>
              Join hundreds of boutique hotels, resorts, and chains that manage check-ins, audits, guest
              communications, and OTA channels effortlessly with A Haalo.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary">Schedule live demo</Link>
              <Link to="/contact" className="btn btn-outline">Talk to a specialist</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Features;
