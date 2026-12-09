import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// External origins the browser actually loads (see ContactForm.tsx). Images
// come from this origin only; fonts are self-hosted by next/font; there is no
// third-party script or analytics.
const apiOrigins = [
  "https://api.web3forms.com", // contact form (fetch POST)
];
// Where the contact form posts when JS hasn't loaded, and the confirmation
// page Web3Forms redirects to (form-action also covers that redirect).
const formOrigins = ["https://api.web3forms.com", "https://web3forms.com"];

// Content Security Policy, static so pages stay statically rendered (no nonces/middleware).
// 'unsafe-inline' is needed for Next.js inline bootstrap scripts and styles;
// 'unsafe-eval' only in dev (React Refresh).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  ["connect-src 'self'", ...apiOrigins].join(" "),
  "object-src 'none'",
  "base-uri 'self'",
  ["form-action 'self'", ...formOrigins].join(" "),
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // The résumé's old address, from before it carried its file name.
      {
        source: "/resume.pdf",
        destination: "/Neev_Rambhia_Resume.pdf",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
