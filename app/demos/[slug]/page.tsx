import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoEmbed } from "@/components/demos/demo-embed";
import { CtaBanner } from "@/components/site/cta-banner";
import { getProjects } from "@/lib/projects";

const demoSlugs = [
  "compliance-dashboard",
  "email-orchestrator",
  "time-tracker",
  "resume-scoring",
];

export function generateStaticParams() {
  return demoSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjects().find((p) => p.demoSlug === slug);
  return {
    title: project ? `${project.title} — Demo` : "Demo",
    description: project?.summary,
  };
}

export default async function DemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!demoSlugs.includes(slug)) notFound();
  const project = getProjects().find((p) => p.demoSlug === slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {project?.title ?? "Demo"}
          </h1>
          <p className="text-sm text-muted-foreground">
            Simulated data — the logic is the real thing.
          </p>
        </div>
        {project && (
          <Button
            variant="outline"
            size="sm"
            nativeButton={false} render={<Link href={`/work/${project.slug}`} />}
          >
            <ArrowLeft data-icon="inline-start" />
            Case study
          </Button>
        )}
      </div>
      <DemoEmbed slug={slug} />
      <div className="mt-12">
        <CtaBanner heading="Want this running in your agency?" />
      </div>
    </div>
  );
}
