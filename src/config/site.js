/*
  Single source of truth for contact details, social links and the site URL.
  Edit values here and every page (Footer, Contact, Support, SEO) updates.
*/
export const SITE = {
  name: "A Haalo AI Hotel PMS",
  // Used for canonical URLs, Open Graph and sitemap.xml. Change if your live domain differs.
  url: "https://ahaalo.com",

  // One support email used everywhere. admin@ is shown only in the footer.
  supportEmail: "support@ahaalo.com",
  adminEmail: "admin@ahaalo.com",

  // Sales / demo numbers (US) - shown on Contact and in the Footer.
  salesPhones: [
    { label: "+1 (209) 828-1961", tel: "+12098281961" },
    { label: "+1 (831) 287-1850", tel: "+18312871850" },
  ],
  // Customer support number (India) - shown on the Support page and used for WhatsApp.
  supportPhone: { label: "+91 7225962759", tel: "+917225962759" },
  whatsapp: "https://wa.me/917225962759",

  address: "920 Riverside Rd Suite A-1, Hollister, CA 95023",

  /*
    Social profiles. Leave a value as "" to hide that icon in the footer.
    Paste the full profile URL, e.g. "https://www.facebook.com/yourpage".
  */
  social: {
    facebook: "",
    twitter: "",
    linkedin: "",
    instagram: "",
  },
};

/*
  Contact form delivery (Web3Forms). Key lives in .env as VITE_WEB3FORMS_ACCESS_KEY.
  See README.md > "Contact form setup".
*/
export const FORM = {
  endpoint: import.meta.env.VITE_FORM_ENDPOINT || "https://api.web3forms.com/submit",
  accessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "",
};
