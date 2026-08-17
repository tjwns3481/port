import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export so Cloudflare Pages can host roomy.page from /out.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
