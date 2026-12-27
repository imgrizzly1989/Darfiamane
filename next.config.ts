import type { NextConfig } from "next";

const csp = [
  "default-src 'self'",
  // Next.js injecte ses scripts d'hydratation en ligne ; aucun domaine tiers n'est autorisé.
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [72, 80], deviceSizes: [420, 640, 828, 1080, 1440, 1920] },
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
  async headers() {
    const common = [
      { key: "Content-Security-Policy", value: csp },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    ];
    const priv = [
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
      { key: "Cache-Control", value: "private, no-store" },
    ];
    return [
      { source: "/:path*", headers: common },
      { source: "/operations/:path*", headers: priv },
      { source: "/espace/:path*", headers: priv },
      { source: "/connexion/:path*", headers: priv },
      { source: "/acces/:path*", headers: priv },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  async redirects() {
    return [
      // Une seule adresse publique : utile dès que www est rattaché au projet Vercel.
      { source: "/:path*", has: [{ type: "host", value: "www.darfinamane.com" }], destination: "https://darfinamane.com/:path*", permanent: true },
      { source: "/admin", destination: "/operations", permanent: false },
      { source: "/:l(fr|ar|en)/signature-privilege", destination: "/:l/privilege", permanent: true },
    ];
  },
};

export default nextConfig;
