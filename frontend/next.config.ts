import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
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
