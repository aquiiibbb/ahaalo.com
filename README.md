# A Haalo AI Hotel PMS - marketing website

React 19 + Vite + react-router-dom.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run lint     # oxlint on src/ only
```

## Where to edit things

| What | File |
| --- | --- |
| Support email, phone numbers, address, WhatsApp, **social links**, site URL | `src/config/site.js` |
| Help centre article list / external doc URLs | `src/data/helpArticles.js` |
| Support page video tutorials (`videoUrl`) | `src/Pages/support.jsx` |
| Per-page title and description | `usePageMeta({...})` at the top of each page |
| Sitemap, robots, social preview image | `public/sitemap.xml`, `public/robots.txt`, `public/og-image.png` |

Social icons only show when a URL is set in `SITE.social`. Leave a network empty to hide its icon.
If your live domain is not `https://ahaalo.com`, change it in `src/config/site.js`, `index.html`, `public/sitemap.xml` and `public/robots.txt`.

## Contact form setup

The form posts JSON to [Web3Forms](https://web3forms.com).

1. On web3forms.com enter the email that should receive enquiries. They email you an **access key**.
2. Locally: copy `.env.example` to `.env` and set `VITE_WEB3FORMS_ACCESS_KEY=your-key`.
3. On Vercel: Project > Settings > Environment Variables > add `VITE_WEB3FORMS_ACCESS_KEY`, then redeploy (Vite reads it at build time).
4. Submit a test enquiry from `/contact`.

The access key is designed to be public in the browser. Do not put private secrets in any `VITE_` variable.

Spam protection: a hidden honeypot field (bots that fill it are ignored) plus basic validation. Web3Forms also filters spam on its side.

Using another service (Formspree, a Vercel serverless function, ...): set `VITE_FORM_ENDPOINT` to its URL. It must accept a JSON POST and answer with `{ "success": true }` on success.
If no key or endpoint is configured, the form shows an error with a mailto fallback instead of silently failing.

## Help centre and videos

Items on the Support page link to `/help/<slug>` placeholder pages. To link an item to real documentation, set `externalUrl` on it in `src/data/helpArticles.js`.
To turn a "Coming soon" video into a player, paste a YouTube link into its `videoUrl` in `src/Pages/support.jsx`.

## SEO note

Titles, descriptions and Open Graph tags are set per route in the browser. Google reads them, but social scrapers (WhatsApp, Facebook) only see the defaults in `index.html`. Per-page social previews would need prerendering.

## Design rules

White, gray and orange only (orange as a small accent), Inter font, tokens in `src/index.css`. Header and footer use `logo-dark.png`; the Home sync section uses `hub-mark.png`.
