import type { NextConfig } from "next";

// Low-risk hardening headers. The session tokens live in browser storage, so the app must never be
// framed by another site and browsers must not guess content types. A full script-src CSP is not set
// here because Next.js injects inline scripts; add one with nonces if the threat model calls for it.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), geolocation=(), microphone=(self)" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return ["www.writexrayreports.com", "rcamff.vercel.app"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://writexrayreports.com/:path*",
      permanent: true,
    }));
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
