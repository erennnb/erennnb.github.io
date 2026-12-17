import type { NextConfig } from "next";

// GitHub Pages için statik çıktı (out/ klasörü).
// Not: cacheComponents ve partialPrefetching statik export ile henüz desteklenmiyor.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
