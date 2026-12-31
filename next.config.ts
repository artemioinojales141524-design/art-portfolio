import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/case-studies", destination: "/work", permanent: true },
    ];
  },
  async rewrites() {
    // Static apps in public/apps/ — serve index.html at the clean folder URL
    return ["poultry-pos", "midasboard", "automation-os", "spotlight-studio", "clinicflow"].map((app) => ({
      source: `/apps/${app}`,
      destination: `/apps/${app}/index.html`,
    }));
  },
};

export default nextConfig;
