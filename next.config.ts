import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Membuat folder .next/standalone berisi server minimal untuk Docker
  output: "standalone",
};

export default nextConfig;
