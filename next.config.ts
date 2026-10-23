import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF first, WebP fallback: far smaller than the source JPEGs
    formats: ["image/avif", "image/webp"],
    // Fewer widths = fewer optimised variants stored and billed on Vercel
    deviceSizes: [640, 828, 1080, 1280, 1680, 1920],
    imageSizes: [96, 256, 384],
    qualities: [75],
    // Sources never change between deploys; cache optimised images for a year
    minimumCacheTTL: 31536000,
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
