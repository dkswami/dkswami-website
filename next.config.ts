import type { NextConfig } from "next";

// Fully static site. `npm run build` writes plain HTML/CSS/JS to ./out, which
// any static host (Firebase Hosting, Cloud Storage, Netlify, nginx...) can serve.
// Cache Components and Partial Prefetching are not supported with output: "export"
// and are not needed for this single static page, so they are disabled.
const nextConfig: NextConfig = {
  output: "export",
  // No image optimisation server exists on a static host.
  images: { unoptimized: true },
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
