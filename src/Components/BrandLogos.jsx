import React from "react";

/* Brand wordmarks as inline SVG, drawn in each brand's colours.
   Sizing is controlled from CSS via the `height` of the svg (width follows the viewBox).
   NOTE: these are clean vector approximations. To use the official artwork, replace the
   matching entry below with the brand's own SVG (from its press / brand-assets page). */

const T = { fontFamily: "Inter, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif" };

const logos = {
  "Booking.com": {
    w: 150,
    node: (
      <text x="0" y="29" fontSize="27" fontWeight="800" letterSpacing="-1" style={T} textLength="150" lengthAdjust="spacingAndGlyphs">
        <tspan fill="#003B95">Booking</tspan>
        <tspan fill="#0896FF">.com</tspan>
      </text>
    ),
  },
  Agoda: {
    w: 126,
    node: (
      <>
        <text x="0" y="29" fontSize="29" fontWeight="800" letterSpacing="-1" fill="#5B5B5F" style={T} textLength="84" lengthAdjust="spacingAndGlyphs">agoda</text>
        {["#E5377E", "#FFB400", "#7AC143", "#00A7E1", "#7B4397"].map((c, i) => (
          <circle key={c} cx={92 + i * 6.6} cy={i % 2 ? 24 : 18} r="3" fill={c} />
        ))}
      </>
    ),
  },
  Airbnb: {
    w: 98,
    node: (
      <text x="0" y="29" fontSize="30" fontWeight="800" letterSpacing="-1.2" fill="#FF5A5F" style={T} textLength="98" lengthAdjust="spacingAndGlyphs">airbnb</text>
    ),
  },
  Expedia: {
    w: 136,
    node: (
      <>
        <text x="0" y="29" fontSize="27" fontWeight="800" letterSpacing="-1" fill="#00355F" style={T} textLength="100" lengthAdjust="spacingAndGlyphs">Expedia</text>
        <circle cx="120" cy="20" r="13" fill="#FFC72C" />
        <path d="M113.5 26.5L126 14M118 13.5h8.5V22" fill="none" stroke="#00355F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  Stripe: {
    w: 92,
    node: (
      <text x="0" y="30" fontSize="32" fontWeight="800" letterSpacing="-1.4" fill="#635BFF" style={T} textLength="92" lengthAdjust="spacingAndGlyphs">stripe</text>
    ),
  },
  Fortis: {
    w: 116,
    node: (
      <>
        <path d="M13 2l11 4v9c0 8-5 14-11 17C7 29 2 23 2 15V6z" fill="#1B3A6B" />
        <path d="M8.5 22V9.5h9.5M8.5 15.5h7" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <text x="32" y="28" fontSize="26" fontWeight="800" letterSpacing="-0.8" fill="#1B3A6B" style={T} textLength="82" lengthAdjust="spacingAndGlyphs">Fortis</text>
      </>
    ),
  },
  QuickBooks: {
    w: 172,
    node: (
      <>
        <circle cx="17" cy="20" r="16" fill="#2CA01C" />
        <path d="M11.5 14.5h5.2a4.2 4.2 0 010 8.4h-1.4M22.5 25.5h-5.2a4.2 4.2 0 010-8.4h1.4" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        <text x="40" y="28" fontSize="24" fontWeight="800" letterSpacing="-0.8" fill="#2CA01C" style={T} textLength="130" lengthAdjust="spacingAndGlyphs">quickbooks</text>
      </>
    ),
  },
  Tally: {
    w: 88,
    node: (
      <>
        <text x="0" y="27" fontSize="28" fontWeight="800" letterSpacing="-1.2" fill="#0B4EA2" style={T} textLength="88" lengthAdjust="spacingAndGlyphs">Tally</text>
        <rect x="2" y="35.5" width="84" height="3.5" rx="1.75" fill="#F5B301" />
      </>
    ),
  },
};

export function BrandLogo({ name, className = "" }) {
  const logo = logos[name];
  if (!logo) return <span className={className}>{name}</span>;
  return (
    <svg
      className={`brand-logo ${className}`.trim()}
      viewBox={`0 0 ${logo.w} 40`}
      width={logo.w}
      height="40"
      role="img"
      aria-label={name}
      focusable="false"
    >
      {logo.node}
    </svg>
  );
}

export default BrandLogo;
