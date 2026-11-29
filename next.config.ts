import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is prerendered at build time; Cloudflare serves the `out/` folder as static assets.
  // Static export rules out Cache Components (partial prerendering), which the site never used.
  output: "export",
};

export default nextConfig;
