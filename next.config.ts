import type { NextConfig } from "next";

// Export estático (pasta `out`), como pede a skill design-taste-frontend.
// O kit visual da skill fica em public/assets e é servido como arquivos simples.
const nextConfig: NextConfig = {
  output: "export",
  productionBrowserSourceMaps: false,
  images: { unoptimized: true },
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
