import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getProjects();
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/work`, priority: 0.9 },
    ...projects.map((p) => ({
      url: `${site.url}/work/${p.slug}`,
      priority: 0.8,
    })),
    ...projects
      .filter((p) => p.demoSlug)
      .map((p) => ({
        url: `${site.url}/demos/${p.demoSlug}`,
        priority: 0.6,
      })),
    { url: `${site.url}/workflows`, priority: 0.8 },
    { url: `${site.url}/apps`, priority: 0.7 },
    { url: `${site.url}/hire`, priority: 0.9 },
    { url: `${site.url}/about`, priority: 0.5 },
    { url: `${site.url}/contact`, priority: 0.9 },
  ];
}
