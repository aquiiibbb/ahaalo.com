import { useEffect } from "react";
import { SITE } from "../config/site";

const DEFAULT_IMAGE = `${SITE.url}/og-image.png`;

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/* Sets <title>, description, canonical and Open Graph / Twitter tags for the current route. */
export default function usePageMeta({ title, description, path = "/" }) {
  useEffect(() => {
    const fullTitle = title.includes("A Haalo") ? title : `${title} | A Haalo`;
    const url = `${SITE.url}${path === "/" ? "" : path}`;
    document.title = fullTitle;
    setMeta("name", "description", description);
    setCanonical(url);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", DEFAULT_IMAGE);
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", DEFAULT_IMAGE);
  }, [title, description, path]);
}
