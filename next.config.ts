import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  // Timeweb runs npm run npm:build and serves dist. CI verifies the default out directory.
  ...(process.env.npm_lifecycle_event === "npm:build"
    ? { distDir: "dist" }
    : {}),
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
};

export default config;
