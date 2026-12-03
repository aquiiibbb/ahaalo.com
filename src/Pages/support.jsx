import React from "react";
import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";
import { SITE } from "../config/site";
import { helpGroups, findArticle, articleHref, slugify } from "../data/helpArticles";
import "./support.css";

const ico = (children) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const supportChannels = [
  {
    icon: ico(<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />),
    title: "Phone support",
    desc: "Speak directly with our hotel experts",
    contact: SITE.supportPhone.label,
    link: `tel:${SITE.supportPhone.tel}`,
    hours: "Mon-Sat: 9AM - 8PM",
  },
  {
    icon: ico(<><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 7l8.5 6 8.5-6" /></>),
    title: "Email support",
    desc: "Get detailed responses within 24 hours",
    contact: SITE.supportEmail,
    link: `mailto:${SITE.supportEmail}`,
    hours: "24/7",
  },
  {
    icon: ico(<><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.3A8.4 8.4 0 1 1 21 11.5z" /><path d="M8.5 10.5h7M8.5 13.5h4.5" /></>),
    title: "WhatsApp chat",
    desc: "Quick responses and instant support",
    contact: "Chat on WhatsApp",
    link: SITE.whatsapp,
    hours: "Instant response",
  },
  {
    icon: ico(<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></>),
    title: "Knowledge base",
    desc: "Access tutorials and documentation",
    contact: "Browse articles",
    link: "/help",
    hours: "Available 24/7",
  },
];

const resources = helpGroups;

/*
  To switch a video from "Coming soon" to a real player, paste its YouTube link into
  videoUrl (watch, youtu.be or embed links all work). Leave it empty to keep "Coming soon".
*/
const videoTutorials = [
  { title: "Cloud PMS Dashboard & Room Grid Walkthrough", duration: "15 min", videoUrl: "" },
  { title: "Channel Manager & Multi-OTA Rate Mapping", duration: "12 min", videoUrl: "" },
  { title: "Direct Booking Engine & Payment Flow Setup", duration: "10 min", videoUrl: "" },
  { title: "Front Desk & Housekeeping Mobile App Operations", duration: "20 min", videoUrl: "" },
];

function toEmbedUrl(url) {
  if (!url) return "";
  try {
    const u = new URL(url);
    let id = "";
    if (u.hostname.includes("youtu.be")) id = u.pathname.slice(1);
    else if (u.pathname.startsWith("/embed/")) id = u.pathname.split("/")[2];
    else id = u.searchParams.get("v") || "";
    return /^[\w-]{6,}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : "";
  } catch {
    return "";
  }
}

function ResourceLink({ article, children }) {
  const href = articleHref(article);
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noreferrer">{children}</a>
  ) : (
    <Link to={href}>{children}</Link>
  );
}

const faqs = [
  { q: "How do I report a technical issue?", a: `Email us at ${SITE.supportEmail} or call our support team. We typically respond within 2-4 hours for urgent issues.` },
  { q: "Is training provided for my staff?", a: "Yes! We provide comprehensive onboarding training for all staff members. Video tutorials and documentation are included." },
  { q: "What's the average response time?", a: "Email: 2-4 hours. WhatsApp: 30 minutes. Phone: Immediate (during business hours)." },
  { q: "Do you offer migration assistance?", a: "Absolutely! Our team handles 24-48 hour zero-downtime migration from your existing software." },
];

function Support() {
  usePageMeta({
    title: "Help & support",
    description: "Reach A Haalo support by phone, email or WhatsApp, and browse setup guides and training for your hotel team.",
    path: "/support",
  });

  return (
    <main className="page support-page">
      <header className="page-hero">
        <div className="container">
          <div className="inner">
            <span className="eyebrow">Help &amp; support</span>
            <h1>We&rsquo;re here to help you succeed</h1>
            <p>Real people, available on the channel you prefer, backed by guides and training for your whole team.</p>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Multiple ways to get help</h2>
            <p>Choose the support channel that works best for you.</p>
          </div>
          <div className="sp-channels">
            {supportChannels.map((c) => {
              const body = (
                <>
                  <span className="sp-icon">{c.icon}</span>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <div className="sp-meta">
                    <strong>{c.contact}</strong>
                    <span>{c.hours}</span>
                  </div>
                </>
              );
              return c.link.startsWith("/") ? (
                <Link key={c.title} to={c.link} className="sp-channel">{body}</Link>
              ) : (
                <a
                  key={c.title}
                  href={c.link}
                  className="sp-channel"
                  target={c.link.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  {body}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section id="resources" className="section tint">
        <div className="container">
          <div className="section-head">
            <h2>Learning resources</h2>
            <p>Explore our comprehensive documentation and tutorials.</p>
          </div>
          <div className="sp-resources">
            {resources.map((r) => (
              <div key={r.title} className="sp-resource">
                <h3>{r.title}</h3>
                <ul>
                  {r.items.map((item) => (
                    <li key={item}>
                      <ResourceLink article={findArticle(slugify(item))}>
                        {item}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                      </ResourceLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Video tutorials &amp; training</h2>
            <p>Learn at your own pace with our software walkthroughs.</p>
          </div>
          <div className="sp-videos">
            {videoTutorials.map((v) => {
              const embed = toEmbedUrl(v.videoUrl);
              return (
                <article key={v.title} className="sp-video">
                  {embed ? (
                    <div className="sp-video-thumb sp-video-embed">
                      <iframe
                        src={embed}
                        title={v.title}
                        loading="lazy"
                        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="sp-video-thumb">
                      <span className="sp-play" aria-hidden="true">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                      </span>
                      <span className="sp-soon">Coming soon</span>
                      <span className="sp-duration">{v.duration}</span>
                    </div>
                  )}
                  <h4>{v.title}</h4>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="container">
          <div className="section-head">
            <h2>Common questions</h2>
            <p>Quick answers to what hoteliers ask us most.</p>
          </div>
          <div className="sp-faqs">
            {faqs.map((f) => (
              <div key={f.q} className="sp-faq">
                <h4>{f.q}</h4>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <div className="cta-box">
            <h2>Still need a hand?</h2>
            <p>Our team is a message away. Tell us what you&rsquo;re working on and we&rsquo;ll get you unblocked.</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary">Contact support</Link>
              <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="btn btn-outline">Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Support;
