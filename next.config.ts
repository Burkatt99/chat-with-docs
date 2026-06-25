import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: [
    "chromadb",
    "@chroma-core/default-embed",
    "pdfjs-dist",
  ],

  devIndicators: false,
};

export default nextConfig;