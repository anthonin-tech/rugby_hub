import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // logos des équipes fournis par ESPN
    remotePatterns: [
      { protocol: "https", hostname: "a.espncdn.com", pathname: "/i/teamlogos/**" },
      // logos fournis par API-Sports (Pro D2)
      { protocol: "https", hostname: "media.api-sports.io", pathname: "/rugby/teams/**" },
    ],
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
