import type { NextConfig } from "next";

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  poweredByHeader: false,
  images: {
    // Keep optimized variants in the browser/CDN cache for a full year.
    minimumCacheTTL: ONE_YEAR_IN_SECONDS,
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    const immutable = `public, max-age=${ONE_YEAR_IN_SECONDS}, immutable`;
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: immutable }],
      },
      {
        source: "/og/:path*",
        headers: [{ key: "Cache-Control", value: immutable }],
      },
      {
        source: "/icons/:path*",
        headers: [{ key: "Cache-Control", value: immutable }],
      },
      {
        source: "/favicon.svg",
        headers: [{ key: "Cache-Control", value: immutable }],
      },
      {
        source: "/favicon.ico",
        headers: [{ key: "Cache-Control", value: immutable }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/reis.html", destination: "/reis", permanent: true },
      {
        source: "/excursies.html",
        destination: "/excursies",
        permanent: true,
      },
      { source: "/duurzaam.html", destination: "/duurzaam", permanent: true },
      { source: "/over-ons.html", destination: "/over-ons", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
