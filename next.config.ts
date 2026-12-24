import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Copia estática de NorthPeak (WordPress) en public/demos/northpeak
  async rewrites() {
    return [
      { source: "/demos/northpeak", destination: "/demos/northpeak/index.html" },
      { source: "/demos/northpeak/labs", destination: "/demos/northpeak/labs/index.html" },
      { source: "/demos/northpeak/labs/:slug", destination: "/demos/northpeak/labs/:slug/index.html" },
    ];
  },
};

export default nextConfig;
