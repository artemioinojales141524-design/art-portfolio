import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/site/cta-banner";
import { ProjectCard } from "@/components/site/project-card";
import { Testimonials } from "@/components/site/testimonials";
import { getFeaturedProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const proofPoints = [
  "Compliance tracking that catches expirations 30 days out",
  "Inboxes that triage themselves in seconds",
  "Payroll-ready timesheets with zero manual math",
];

export default function HomePage() {
  const projects = getFeaturedProjects();

  return (
    <div className="mx-auto max-w-6xl px-4">
      {/* Hero */}
      <section className="py-20 text-center sm:py-28">
        <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          {site.tagline}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          This isn&apos;t a portfolio — it&apos;s a showroom. Every system below
          is a working replica of automation I&apos;ve built for real agencies.
          Click around, press play, try to break them.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button size="lg" nativeButton={false} render={<Link href="/work" />}>
            Explore the systems
          </Button>
          <Button size="lg" variant="outline" nativeButton={false} render={<Link href="/contact" />}>
            Book a call
          </Button>
        </div>
      </section>

      {/* Flagship cards */}
      <section className="pb-16">
        <h2 className="text-2xl font-semibold tracking-tight">
          Flagship systems
        </h2>
        <p className="mt-1 text-muted-foreground">
          Three systems, three business problems solved. Each one has a live
          interactive demo.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* Social proof strip */}
      <section className="border-y py-10">
        <div className="grid gap-6 text-center sm:grid-cols-3">
          {proofPoints.map((point) => (
            <p key={point} className="text-sm font-medium text-muted-foreground">
              {point}
            </p>
          ))}
        </div>
      </section>

      <Testimonials />

      <div className="py-16">
        <CtaBanner />
      </div>
    </div>
  );
}
