/*
  Help centre placeholder articles. When real documentation exists, either set `externalUrl`
  on an item (the Support page then links straight to it) or replace the intro text.
*/
export const helpGroups = [
  { title: "Getting started", items: ["Setup Guide", "First Day Checklist", "Creating Your First Booking", "User Accounts"] },
  { title: "Property management", items: ["Room Configuration", "Rate Management", "Inventory Control", "Guest Profiles"] },
  { title: "Channels & booking", items: ["Channel Manager Setup", "OTA Integration", "Direct Booking Engine", "Payment Gateway"] },
  { title: "Billing & reports", items: ["Invoice Generation", "Sales & Lodging Tax Handling", "Revenue Reports", "Financial Dashboard"] },
];

export const slugify = (s) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const helpArticles = helpGroups.flatMap((g) =>
  g.items.map((title) => ({
    slug: slugify(title),
    title,
    group: g.title,
    externalUrl: "", // e.g. "https://docs.ahaalo.com/setup-guide" - leave empty to use the placeholder page
    intro: `The full ${title.toLowerCase()} article is being written. In the meantime our team can walk you through it on a call or over WhatsApp.`,
  }))
);

export const findArticle = (slug) => helpArticles.find((a) => a.slug === slug);
export const articleHref = (a) => a.externalUrl || `/help/${a.slug}`;
