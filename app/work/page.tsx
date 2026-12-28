import type { Metadata } from "next";
import { CtaBanner } from "@/components/site/cta-banner";
import { ProjectCard } from "@/components/site/project-card";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies of automation systems built for home care and service agencies, most with an interactive demo.",
};

export default function WorkPage() {
  const projects = getProjects();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Case studies</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Real systems, sanitized data. Every case study leads with the business
        outcome, and most include a working demo you can drive yourself.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
