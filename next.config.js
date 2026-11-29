/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

// Everything except the badge may not be framed by other sites (clickjacking).
const noFraming = [
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Content-Security-Policy",
    value: "base-uri 'self'; object-src 'none'; form-action 'self'; frame-ancestors 'none'",
  },
];

const nextConfig = {
  poweredByHeader: false,
  // Short links (LinkedIn, mails): permanent server redirects to the pricing page with the package selected,
  // so search engines never see an empty copy of the homepage at these addresses.
  async redirects() {
    return [
      { source: "/site-audit", destination: "/price?tier=SITE_AUDIT", permanent: true },
      { source: "/re-scan", destination: "/price?tier=RE_SCAN", permanent: true },
      { source: "/re-scan-adviezen", destination: "/price?tier=RE_SCAN_ADV", permanent: true },
    ];
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Old badge embeds use an <iframe> to /embed/psa, so that path stays frameable.
      { source: "/((?!embed/).*)", headers: noFraming },
    ];
  },
};

module.exports = nextConfig;
