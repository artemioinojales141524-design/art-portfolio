import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ExternalLink, Maximize2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CaseStudyPage } from "@/components/showcase/case-study-page";
import { ToolList } from "@/components/showcase/tool-list";
import { CtaBanner } from "@/components/site/cta-banner";
import { DocLinkButton } from "@/components/site/doc-link-button";
import { MetricCard } from "@/components/site/metric-card";
import { ScreenshotCard } from "@/components/site/screenshot-card";
import { DemoEmbed } from "@/components/demos/demo-embed";
import { TimeTrackerWorkflows } from "@/components/demos/time-tracker-workflows";
import { VideoEmbed } from "@/components/site/video-embed";
import { caseStudies } from "@/lib/case-studies";
import { getProject, getProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  // What LinkedIn, Facebook and X show when this page is shared. Uses the www
  // address because the plain one redirects, and JPG because not every site
  // reads WebP. Every case study needs a picture at public/share/<slug>.jpg.
  const pageUrl = `https://www.artthevaspecialist.space/work/${slug}`;
  const image = {
    url: `https://www.artthevaspecialist.space/share/${slug}.jpg`,
    width: 1280,
    height: 720,
    alt: project.title,
  };
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      url: pageUrl,
      siteName: site.brand,
      type: "article",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: [image],
    },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  // Finished case studies use the new layout. The others keep the older one
  // until their text is rewritten.
  const study = caseStudies[slug];
  if (study) return <CaseStudyPage project={project} study={study} />;

  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      {/* Back to the Work listing */}
      <Link
        href="/work"
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to Case Studies
      </Link>

      {/* Outcome-first header */}
      <header>
        <p className="text-sm font-medium text-muted-foreground">
          {project.client}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">{project.outcome}</p>
        <div className="mt-6">
          <ToolList project={project} />
        </div>
      </header>

      {/* Metrics */}
      {project.metrics.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <MetricCard key={m.label} metric={m} />
          ))}
        </div>
      )}

      {/* Clickable replica, opens in a new tab */}
      {project.liveDemoUrl && (
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Button
            size="lg"
            nativeButton={false}
            render={
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            Try the live demo
            <ExternalLink data-icon="inline-end" />
          </Button>
          <p className="text-sm text-muted-foreground">
            Opens in a new tab. Sample data only, best on a computer.
          </p>
        </div>
      )}

      {/* Demo */}
      {project.demoSlug && (
        <section className="mt-10">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-tight">
              Try the live demo
            </h2>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false} render={<Link href={`/demos/${project.demoSlug}`} />}
            >
              <Maximize2 data-icon="inline-start" />
              Full screen
            </Button>
          </div>
          <DemoEmbed slug={project.demoSlug} />
        </section>
      )}

      {/* Video walkthrough */}
      {project.videoUrl && (
        <section className="mt-10">
          <div className="mb-3 flex items-center gap-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Watch the real system
            </h2>
            {project.videoDraft && (
              <Badge variant="secondary">Draft, still in progress</Badge>
            )}
          </div>
          <VideoEmbed url={project.videoUrl} title={project.title} />
        </section>
      )}

      {/* Case study body */}
      <div className="prose prose-neutral dark:prose-invert mt-10 max-w-none">
        <MDXRemote
          source={project.content}
          components={{ DocLinkButton, ScreenshotCard, TimeTrackerWorkflows }}
        />
      </div>

      {/* Collapsible tech details */}
      <Accordion className="mt-8">
        <AccordionItem value="stack">
          <AccordionTrigger>Tech stack details</AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div className="mt-16">
        <CtaBanner />
      </div>
    </article>
  );
}
