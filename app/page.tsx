import Link from "next/link";
import { Inter } from "next/font/google";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/site/cta-banner";
import { CtaLink } from "@/components/site/cta-link";
import { ProjectCard } from "@/components/site/project-card";
import { Testimonials } from "@/components/site/testimonials";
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
          <h1 className="text-[40px] font-bold uppercase leading-[1.1] tracking-[-1px] text-white text-shadow-lg sm:text-[55px]">
            {site.tagline}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-xl font-light text-[rgb(117,136,163)] text-shadow-lg">
            This isn&apos;t just a portfolio — it&apos;s a showroom. Every system
            below is a working replica of automation I&apos;ve built for real
            agencies. Click around, press play, try to break them.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button
              size="lg"
              variant="gradient"
              nativeButton={false}
              render={<Link href="/work" />}
              className="h-auto rounded-xl px-10 py-4 text-base font-semibold"
            >
              Explore the systems
            </Button>
            <CtaLink
              size="lg"
              className="h-auto rounded-xl px-10 py-4 text-base"
            >
              Book a call
            </CtaLink>
          </div>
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

        <Testimonials />

        <div className="py-16">
          <CtaBanner />
        </div>
      </div>
    </>
  );
}
