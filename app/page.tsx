import Image from "next/image";
import Link from "next/link";
import s from "@/components/showcase/showcase.module.css";
import { ProjectSlider } from "@/components/showcase/project-slider";
import { ToolList } from "@/components/showcase/tool-list";
import { VideoPlayer } from "@/components/showcase/video-player";
import { CtaLink } from "@/components/site/cta-link";
import { Testimonials } from "@/components/site/testimonials";
import { webApps } from "@/lib/apps";
import { caseStudies } from "@/lib/case-studies";
import { getProject } from "@/lib/projects";
import { workCards } from "@/lib/work-cards";

const how = [
  {
    title: "Map the process",
    text: "Who touches it, where it breaks, and what it costs when it does.",
  },
  {
    title: "Fix the worst part first",
    text: "The smallest system that removes the biggest pain. Days, not months.",
  },
  {
    title: "Test it and hand it over",
    text: "Error handling, written steps and a walkthrough, so your team owns it.",
  },
];

export default function HomePage() {
  return (
    <div className={s.page}>
      <ProjectSlider />

      <section className={`${s.in} ${s.sec} scroll-mt-16`} id="work">
        <h2>Watch my projects</h2>
        <div className={s.videos}>
          {workCards.map((card) => {
            const study = caseStudies[card.slug];
            const project = getProject(card.slug);
            return (
              <article key={card.slug} className={s.video}>
                <VideoPlayer
                  src={project?.videoUrl}
                  poster={study?.poster ?? card.poster ?? card.image}
                  title={card.title}
                  length={study?.videoLength}
                />
                <div>
                  <h3>{card.title}</h3>
                  <p>
                    {card.line} {card.more}
                  </p>
                  {project && <ToolList project={project} />}
                  <Link
                    className={s.btn}
                    href={`/work/${card.slug}`}
                    aria-label={`Read the case study: ${card.title}`}
                  >
                    Read the case study
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <p className={s.note}>
          Dashboard, email, résumé and time tracker screens show sample data.
        </p>
      </section>

      <section className={s.butter}>
        <div className={`${s.in} ${s.about}`}>
          <Image
            src="/brand/art.webp"
            alt="Art Inojales"
            width={900}
            height={1028}
            sizes="(max-width: 820px) 100vw, 40vw"
          />
          <div className={s.aboutText}>
            <h2>I did this work by hand first</h2>
            <p>
              I started as a virtual assistant. I automate processes I’ve
              personally run, so I know where they break: the call-off email at
              6 AM, or the certification that expires mid-shift.
            </p>
            <ol className={s.how}>
              {how.map((h) => (
                <li key={h.title}>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={`${s.in} ${s.sec}`}>
        <h2>Web apps you can open</h2>
        <ul className={s.apps}>
          {webApps.map((app) => {
            const inner = (
              <>
                <h3>{app.shortName ?? app.name}</h3>
                <p>{app.short}</p>
              </>
            );
            return (
              <li key={app.href}>
                {app.external === false ? (
                  <Link href={app.href}>{inner}</Link>
                ) : (
                  <a href={app.href} target="_blank" rel="noopener noreferrer">
                    {inner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
        <Testimonials />
      </section>

      <section className={s.forest}>
        <div className={`${s.in} ${s.sec} ${s.end}`}>
          <div>
            <h2>Bring me your messiest process</h2>
            <p>
              Book a 30-minute call. I’ll tell you exactly how I’d automate it.
            </p>
          </div>
          <CtaLink className="h-12 rounded-[4px] px-5 text-[17px]">
            Book a call
          </CtaLink>
        </div>
      </section>
    </div>
  );
}
