import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  output: "standalone",
  images: {
    remotePatterns: [new URL("https://personal-portfolio-bucket-812332354182-ap-southeast-1-an.s3.ap-southeast-1.amazonaws.com/public/*")]
  }
};

export default nextConfig;
