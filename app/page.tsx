import Image from "next/image";
import Link from "next/link";
import s from "@/components/showcase/showcase.module.css";
import { VideoPlayer } from "@/components/showcase/video-player";
import { WorkCard } from "@/components/showcase/work-card";
import { CtaLink } from "@/components/site/cta-link";
import { Testimonials } from "@/components/site/testimonials";
import { webApps } from "@/lib/apps";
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
  const [studio, leads, helpDesk, compliance, email, resume, time] = workCards;

  return (
    <div className={s.page}>
      <div className={s.forest}>
        <div className={`${s.in} ${s.hero}`}>
          <h1>I build the systems that do your team’s repeat work.</h1>
          <div className={s.say}>
            <p>
              I’m Art Inojales. I work in HighLevel, n8n and Claude, and you can
              try most of these projects yourself.
            </p>
            <div className={s.acts}>
              <a className={s.btn} href="#work">
                See the work
              </a>
              <Link className={`${s.btn} ${s.ghost}`} href="/hire">
                I’m hiring
              </Link>
            </div>
          </div>
          <div className={s.pic}>
            <Image
              src="/brand/office.webp"
              alt="A 3D office where ten AI employees make social media posts, one of Art's projects"
              width={2000}
              height={1223}
              sizes="(max-width: 1100px) 130vw, 75vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>

      <section className={`${s.in} ${s.sec} scroll-mt-16`} id="work">
        <h2>That office is a real project</h2>
        <div className={s.lead}>
          <VideoPlayer
            src="/work/spotlight-studio-video.mp4"
            poster="/brand/thumb-spotlight-studio.webp"
            title="Spotlight Studio"
            length="3:43"
          />
          <div>
            <h3>{studio.title}</h3>
            <p>{studio.line}</p>
            <span className={s.big}>19</span>
            <p>posts published for two brands, all on the planned day.</p>
            <div className={s.acts}>
              <Link className={s.btn} href={`/work/${studio.slug}`}>
                Read the case study
              </Link>
            </div>
          </div>
        </div>
        <div className={s.jobs}>
          <WorkCard card={leads} size="narrow" />
          <WorkCard card={helpDesk} size="wide" />
          <WorkCard card={compliance} size="wide" forest />
          <WorkCard card={email} size="narrow" />
          <WorkCard card={resume} />
          <WorkCard card={time} forest />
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
