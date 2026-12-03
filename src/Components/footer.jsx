import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { SITE } from "../config/site";
import "./footer.css";
import logo from "../assets/logo-dark.png";

const Icon = ({ children }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const socialIcons = {
  facebook: { label: "Facebook", path: "M14 8h3V4h-3c-3.31 0-5 1.69-5 5v3H6v4h3v8h4v-8h3.5l.5-4H13V9c0-.55.45-1 1-1z" },
  twitter: { label: "Twitter", path: "M23.5 4.7c-.8.35-1.65.59-2.55.69a4.45 4.45 0 0 0 1.95-2.46 8.9 8.9 0 0 1-2.82 1.08 4.43 4.43 0 0 0-7.7 3.03c0 .35.04.69.11 1.01A12.58 12.58 0 0 1 3.35 3.43a4.43 4.43 0 0 0 1.37 5.91 4.4 4.4 0 0 1-2-.55v.06a4.43 4.43 0 0 0 3.55 4.34c-.36.1-.74.15-1.13.15-.28 0-.55-.03-.81-.08a4.44 4.44 0 0 0 4.14 3.08A8.9 8.9 0 0 1 2.98 18.2c-.35 0-.69-.02-1.03-.06a12.55 12.55 0 0 0 6.8 1.99c8.16 0 12.62-6.76 12.62-12.62 0-.19 0-.38-.01-.57a9.02 9.02 0 0 0 2.14-2.24z" },
  linkedin: { label: "LinkedIn", path: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.38 4.28 5.48v6.27zM5.34 7.41a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM3.56 8.98h3.56v11.47H3.56V8.98z" },
  instagram: { label: "Instagram", path: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" },
};

function Footer() {
  const [activeModal, setActiveModal] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const socials = Object.entries(socialIcons).filter(([key]) => SITE.social[key]);

  useEffect(() => {
    if (!activeModal) return;
    const onKey = (e) => e.key === "Escape" && setActiveModal(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeModal]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // Open the matching product tab on the Home page, from any page.
  const handleServiceClick = (e, tabId) => {
    e.preventDefault();
    if (location.pathname === "/") {
      window.dispatchEvent(new CustomEvent("haalo_switch_product_tab", { detail: tabId }));
      navigate({ pathname: "/", hash: `#${tabId}` }, { replace: true });
    } else {
      navigate({ pathname: "/", hash: `#${tabId}` });
    }
  };

  const legalContent = {
    privacy: {
      title: "Privacy Policy",
      badge: "Compliance & Data",
      content: (
        <>
          <p className="modal-intro">
            At <strong>A Haalo AI Hotel PMS</strong>, we are committed to safeguarding guest, hotelier, and transaction data across all cloud operations.
          </p>

          <div className="modal-section">
            <h4>
              Information We Collect
            </h4>
            <p>
              We process hotel reservations, guest check-in folios, OTA sync payloads, tax-compliant invoicing details, and property configuration metrics strictly to deliver PMS services.
            </p>
          </div>

          <div className="modal-section">
            <h4>
              Data Security &amp; Storage
            </h4>
            <p>
              All communications, API transfers, and cloud database instances utilize end-to-end 256-bit encryption. Payment transactions are routed directly through PCI-DSS compliant gateways.
            </p>
          </div>

          <div className="modal-section">
            <h4>
              No Third-Party Resale
            </h4>
            <p>
              We never monetize, sell, or rent guest information or property revenue metrics to third-party data brokers or marketing agencies.
            </p>
          </div>
        </>
      ),
    },
    terms: {
      title: "Terms of Service",
      badge: "Agreement",
      content: (
        <>
          <p className="modal-intro">
            By accessing or using the Haalo Cloud PMS, 2-Way Channel Manager, and Direct Booking Engine, you agree to these operational terms.
          </p>

          <div className="modal-section">
            <h4>
              0% Commission Guarantee
            </h4>
            <p>
              Direct reservations generated via our integrated booking engine carry zero commission fees from A Haalo. Payment processing rates are governed by your configured payment gateway.
            </p>
          </div>

          <div className="modal-section">
            <h4>
              Channel Synchronization &amp; Availability
            </h4>
            <p>
              Inventory and rate updates are pushed in sub-second 2-way cycles. Property managers remain responsible for maintaining valid credentials and base contract rules with connected OTAs.
            </p>
          </div>

          <div className="modal-section">
            <h4>
              Service Level Agreement
            </h4>
            <p>
              We commit to an industry-standard 99.98% platform uptime backed by automated continuous cloud redundancy and daily secure night audit logs.
            </p>
          </div>
        </>
      ),
    },
    security: {
      title: "Platform Security & Compliance",
      badge: "Security Standard",
      content: (
        <>
          <p className="modal-intro">
            Enterprise-grade security controls safeguard your hotel operations, booking channels, and customer financial transactions.
          </p>

          <div className="modal-section">
            <h4>
              Cloud Encryption &amp; Backups
            </h4>
            <p>
              Continuous real-time database replication, automated daily night audit backups, and TLS 1.3 encryption across all communication endpoints.
            </p>
          </div>

          <div className="modal-section">
            <h4>
              Role-Based Access Control (RBAC)
            </h4>
            <p>
              Granular permission safeguards allow managers to restrict front-desk folios, night audit financial data, and housekeeping status by specific staff user roles.
            </p>
          </div>

          <div className="modal-section">
            <h4>
              Incident Monitoring &amp; Redundancy
            </h4>
            <p>
              24/7 automated monitoring prevents unauthorized administrative attempts, data leaks, and race conditions during high-volume OTA inventory synchronization.
            </p>
          </div>
        </>
      ),
    },
  };

  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label="A Haalo home">
              <img src={logo} alt="A Haalo AI Hotel PMS" className="footer-logo" width="1400" height="457" loading="lazy" decoding="async" />
            </Link>
            <p>
              Cloud PMS, channel manager and direct booking engine, built to run hotels without double bookings or commissions.
            </p>
            {socials.length > 0 && (
              <div className="footer-social">
                {socials.map(([key, { label, path }]) => (
                  <a key={key} href={SITE.social[key]} target="_blank" rel="noopener noreferrer" aria-label={label}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={path} /></svg>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="footer-col">
            <h4>Products</h4>
            <ul>
              <li><a href="/#pms" onClick={(e) => handleServiceClick(e, "pms")}>Property Management (PMS)</a></li>
              <li><a href="/#channel" onClick={(e) => handleServiceClick(e, "channel")}>Channel Manager</a></li>
              <li><a href="/#engine" onClick={(e) => handleServiceClick(e, "engine")}>Direct Booking Engine</a></li>
              <li><a href="/#website" onClick={(e) => handleServiceClick(e, "website")}>Website Development</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/integration">Integrations</Link></li>
              <li><Link to="/services">All services</Link></li>
              <li><Link to="/support">Help &amp; Support</Link></li>
              <li><Link to="/contact">Contact us</Link></li>
            </ul>
          </div>

          <div className="footer-col footer-contact">
            <h4>Get in touch</h4>
            <ul>
              <li>
                <Icon><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></Icon>
                <span>{SITE.address}</span>
              </li>
              <li>
                <Icon><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></Icon>
                <span className="footer-stack">
                  {SITE.salesPhones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>
                  ))}
                </span>
              </li>
              <li>
                <Icon><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></Icon>
                <span className="footer-stack">
                  <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
                  <a href={`mailto:${SITE.adminEmail}`}>{SITE.adminEmail}</a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <p>&copy; {new Date().getFullYear()} A Haalo. All rights reserved.</p>
            <div className="footer-legal">
              <button type="button" onClick={() => setActiveModal("privacy")}>Privacy Policy</button>
              <button type="button" onClick={() => setActiveModal("terms")}>Terms of Service</button>
              <button type="button" onClick={() => setActiveModal("security")}>Security</button>
            </div>
            <button type="button" className="footer-top" onClick={scrollToTop} aria-label="Back to top">
              Back to top
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
            </button>
          </div>
        </div>
      </footer>

      {activeModal && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-badge">{legalContent[activeModal].badge}</span>
                <h3 id="modal-title">{legalContent[activeModal].title}</h3>
              </div>
              <button type="button" className="modal-close" onClick={() => setActiveModal(null)} aria-label="Close dialog">&times;</button>
            </div>
            <div className="modal-body">{legalContent[activeModal].content}</div>
            <div className="modal-footer">
              <button type="button" className="btn btn-dark" onClick={() => setActiveModal(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Footer;
