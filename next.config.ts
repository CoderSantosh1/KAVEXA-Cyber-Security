import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { qualities: [75, 85, 95] },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
