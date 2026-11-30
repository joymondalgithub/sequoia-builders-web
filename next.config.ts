import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/services/adus-custom-cabins",
        destination: "/services/adus",
        permanent: true,
      },
      {
        source: "/services/kitchen-bath-remodeling",
        destination: "/services/kitchen-bath-remodels",
        permanent: true,
      },
      {
        source: "/services/decks-pergolas-patios",
        destination: "/services/decks",
        permanent: true,
      },
      {
        source: "/services/new-home-construction",
        destination: "/services/new-construction",
        permanent: true,
      },
      {
        source: "/services/whole-home-renovations-roofing",
        destination: "/services/new-construction",
        permanent: true,
      },
    ];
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
