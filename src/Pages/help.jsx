import React from "react";
import { Link, useParams } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";
import { helpGroups, helpArticles, findArticle, articleHref, slugify } from "../data/helpArticles";
import { SITE } from "../config/site";
import "./help.css";

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

function ContactBand({ title = "Need this explained now?", text = "Our support team can walk you through it live." }) {
  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta-box">
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-primary">Contact support</Link>
            <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="btn btn-outline">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HelpIndex() {
  usePageMeta({
    title: "Help centre",
    description: "Setup guides, rate management, channel manager and billing articles for A Haalo Cloud PMS.",
    path: "/help",
  });

  return (
    <main className="page help-page">
      <header className="page-hero">
        <div className="container">
          <div className="inner">
            <span className="eyebrow">Knowledge base</span>
            <h1>Help centre</h1>
            <p>Guides for setting up and running your property on A Haalo.</p>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="hp-groups">
            {helpGroups.map((g) => (
              <div key={g.title} className="hp-group">
                <h2>{g.title}</h2>
                <ul>
                  {g.items.map((item) => {
                    const a = findArticle(slugify(item));
                    const href = articleHref(a);
                    const external = href.startsWith("http");
                    return (
                      <li key={item}>
                        {external ? (
                          <a href={href} target="_blank" rel="noreferrer">{item}<Arrow /></a>
                        ) : (
                          <Link to={href}>{item}<Arrow /></Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </main>
  );
}

export function HelpArticle() {
  const { slug } = useParams();
  const article = findArticle(slug);

  usePageMeta({
    title: article ? article.title : "Article not found",
    description: article ? article.intro : "This help article could not be found.",
    path: `/help/${slug}`,
  });

  if (!article) {
    return (
      <main className="page help-page">
        <header className="page-hero">
          <div className="container">
            <div className="inner">
              <span className="eyebrow">Knowledge base</span>
              <h1>Article not found</h1>
              <p>The page you are looking for does not exist or has moved.</p>
              <Link to="/help" className="btn btn-primary hp-back-btn">Browse the help centre</Link>
            </div>
          </div>
        </header>
      </main>
    );
  }

  const related = helpArticles.filter((a) => a.group === article.group && a.slug !== article.slug);

  return (
    <main className="page help-page">
      <header className="page-hero">
        <div className="container">
          <div className="inner">
            <nav className="hp-crumbs" aria-label="Breadcrumb">
              <Link to="/support">Help &amp; Support</Link>
              <span aria-hidden="true">/</span>
              <Link to="/help">Help centre</Link>
            </nav>
            <span className="eyebrow">{article.group}</span>
            <h1>{article.title}</h1>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container hp-article-grid">
          <article className="hp-article">
            <p>{article.intro}</p>
            <div className="hp-article-actions">
              <Link to="/contact" className="btn btn-primary">Contact support</Link>
              <Link to="/help" className="btn btn-outline">All articles</Link>
            </div>
          </article>

          <aside className="hp-related" aria-label="Related articles">
            <h2>More in {article.group.toLowerCase()}</h2>
            <ul>
              {related.map((a) => (
                <li key={a.slug}>
                  <Link to={articleHref(a)}>{a.title}<Arrow /></Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
}
