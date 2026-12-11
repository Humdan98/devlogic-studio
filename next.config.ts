import type { NextConfig } from "next";

// Fully static site: every page is pre-rendered to HTML at build time.
// trailingSlash keeps today's URLs exactly (/services/shopify-development/).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
