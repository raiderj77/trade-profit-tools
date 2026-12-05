import type { NextConfig } from "next";

const commonSecurityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const frameDenyHeaders = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
];

// Placement embed route: frameable only by allowlisted partner origins.
// Keep this list in sync with EMBED_HOSTS in src/lib/embed-capture.mjs,
// which is the source of truth for the embed program.
const embedFrameHeaders = [
  {
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'self' https://yourfriendlydeveloper.com https://www.yourfriendlydeveloper.com",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: commonSecurityHeaders,
      },
      { source: "/", headers: frameDenyHeaders },
      { source: "/demo", headers: frameDenyHeaders },
      { source: "/privacy", headers: frameDenyHeaders },
      { source: "/opportunities/:path*", headers: frameDenyHeaders },
      { source: "/embed/lead-value", headers: embedFrameHeaders },
    ];
  },
};

export default nextConfig;
