import Link from "next/link";
import { Inter } from "next/font/google";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/site/cta-banner";
import { ProjectCard } from "@/components/site/project-card";
import { Testimonials } from "@/components/site/testimonials";
import { webApps } from "@/lib/apps";
import { getFeaturedProjects } from "@/lib/projects";
import { site } from "@/lib/site";

// Matches the Inter/700/uppercase hero styling on the existing
// artthevaspecialist.space site — scoped to this hero only.
const inter = Inter({ subsets: ["latin"], weight: ["300", "600", "700"] });

export default function HomePage() {
  const projects = getFeaturedProjects();

  return (
    <>
      {/* Hero — full-bleed video, breaks out of the content column on purpose */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden text-center">
        <video
          className="absolute inset-0 -z-10 size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/hero-bg.webm" type="video/webm" />
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className={`mx-auto max-w-3xl px-4 ${inter.className}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3ebaf4] text-shadow-lg sm:text-sm">
            Art Inojales · CRM, Automation &amp; AI Specialist
          </p>
          <h1 className="mt-3 text-[32px] font-bold uppercase leading-[1.1] tracking-[-1px] text-white text-shadow-lg sm:text-[46px]">
            Automation systems that run a real home care agency, live, and you
            can drive them.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg font-light text-[rgb(117,136,163)] text-shadow-lg sm:text-xl">
            This isn&apos;t a portfolio, it&apos;s a showroom. Every system below
            is a working replica of production automation I built in GoHighLevel,
            n8n, and Google Apps Script, rebuilt with fictional data so you can
            click around, press play, and try to break them.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              variant="gradient"
              nativeButton={false}
              render={<Link href="/work" />}
              className="h-auto rounded-xl px-10 py-4 text-base font-semibold"
            >
              Explore the systems
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<Link href="/hire" />}
              className="h-auto rounded-xl border-white/40 bg-white/5 px-10 py-4 text-base font-semibold text-white hover:bg-white/15"
            >
              Hiring? Start here
            </Button>
          </div>
          <p className="mt-5 text-sm text-white/70 text-shadow-lg">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:text-white hover:underline"
            >
              LinkedIn ↗
            </a>
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        {/* Flagship cards */}
        <section className="pb-16 pt-16">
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

        {/* Web apps teaser */}
        <section className="pb-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Standalone web apps
              </h2>
              <p className="mt-1 text-muted-foreground">
                Full applications built from scratch, each opens in a new tab,
                ready to drive.
              </p>
            </div>
            <Link
              href="/apps"
              className="text-sm font-medium text-primary hover:underline"
            >
              About these apps →
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {webApps.map((app) => {
              const cardClass =
                "group rounded-xl border p-5 transition-colors hover:bg-muted/40";
              const inner = (
                <>
                  <p className="font-semibold">{app.name}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {app.tagline}
                  </p>
                  <span className="mt-3 inline-block text-sm font-medium text-primary">
                    {app.external === false ? "See how it works →" : "Launch app ↗"}
                  </span>
                </>
              );
              return app.external === false ? (
                <Link key={app.href} href={app.href} className={cardClass}>
                  {inner}
                </Link>
              ) : (
                <a
                  key={app.href}
                  href={app.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClass}
                >
                  {inner}
                </a>
              );
            })}
          </div>
        </section>

        <Testimonials />

        <div className="py-16">
          <CtaBanner />
        </div>
      </div>
    </>
  );
}
