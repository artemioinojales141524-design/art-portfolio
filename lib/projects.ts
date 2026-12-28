import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectFrontmatter {
  title: string;
  slug: string;
  client: string;
  category: "ghl" | "n8n" | "apps_script" | "hybrid";
  platforms: string[];
  summary: string;
  problem: string;
  outcome: string;
  metrics: ProjectMetric[];
  stack: string[];
  demoSlug?: string;
  /** Clickable replica in public/apps, opened in a new tab. */
  liveDemoUrl?: string;
  videoUrl?: string;
  /** Unfinished video: shown with a Draft label locally, hidden on the live site. */
  videoDraft?: boolean;
  featured: boolean;
  sortOrder: number;
}

export interface Project extends ProjectFrontmatter {
  content: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content", "work");

function parseProjectFile(filePath: string): Project {
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    title: data.title,
    slug: data.slug,
    client: data.client,
    category: data.category,
    platforms: data.platforms ?? [],
    summary: data.summary,
    problem: data.problem,
    outcome: data.outcome,
    metrics: data.metrics ?? [],
    stack: data.stack ?? [],
    demoSlug: data.demoSlug || undefined,
    liveDemoUrl: data.liveDemoUrl || undefined,
    videoUrl:
      data.videoDraft && process.env.NODE_ENV === "production"
        ? undefined
        : data.videoUrl || undefined,
    videoDraft: data.videoDraft ?? false,
    featured: data.featured ?? false,
    sortOrder: data.sortOrder ?? 0,
    content,
  };
}

export function getProjects(): Project[] {
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx"));
  return files
    .map((f) => parseProjectFile(path.join(CONTENT_DIR, f)))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((p) => p.featured);
}
