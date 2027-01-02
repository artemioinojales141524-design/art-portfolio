import Image from "next/image";
import Link from "next/link";
import { DemoEmbed } from "@/components/demos/demo-embed";
import { TimeTrackerWorkflows } from "@/components/demos/time-tracker-workflows";
import { ScreenshotCard } from "@/components/site/screenshot-card";
import type { CaseStudy, Item } from "@/lib/case-studies";
import type { Project } from "@/lib/projects";
import { BadgeArt, DoorsArt, InboxArt, PunchArt, ScoresArt, TicketsArt } from "./hero-art";
import s from "./showcase.module.css";
import { ToolList } from "./tool-list";
import { VideoPlayer } from "./video-player";

const cx = (...names: (string | false | undefined)[]) =>
  names.filter(Boolean).join(" ");

function List({ items }: { items: Item[] }) {
  return (
    <ul className={s.list}>
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  );
}

const paragraphs = (text: string[]) => text.map((t) => <p key={t}>{t}</p>);

export function CaseStudyPage({
  project,
  study,
}: {
  project: Project;
  study: CaseStudy;
}) {
  const hasFirstButton = !!project.liveDemoUrl || !!project.demoSlug;
  const hasVideoButton = !!project.videoUrl && !!study.poster;

  return (
    <article className={s.page}>
      <div className={s.forest}>
        <div className={cx(s.in, s.hero, s.heroCase)}>
          <h1>{study.headline}</h1>
          <div className={s.say}>
            <p>{study.intro}</p>
            <div className={s.acts}>
              {project.liveDemoUrl && (
                <a
                  className={s.btn}
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Walk around the office
                </a>
              )}
              {project.demoSlug && (
                <a className={s.btn} href="#demo">
                  Try the demo
                </a>
              )}
              {hasVideoButton && (
                <a
                  className={cx(s.btn, hasFirstButton && s.ghost)}
                  href="#video"
                >
                  Watch the video
                </a>
              )}
              {study.workflows && (
                <Link
                  className={cx(s.btn, (hasFirstButton || hasVideoButton) && s.ghost)}
                  href="/workflows"
                >
                  See the workflows
                </Link>
              )}
            </div>
          </div>
          {study.hero === "office" ? (
            <div className={s.pic}>
              <Image
                src="/brand/office.webp"
                alt="The Spotlight Studio office in 3D, with ten AI employees at their desks"
                width={2000}
                height={1223}
                sizes="(max-width: 1100px) 130vw, 75vw"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          ) : (
            <div className={s.art}>
              {study.hero === "tickets" ? (
                <TicketsArt />
              ) : study.hero === "doors" ? (
                <DoorsArt />
              ) : study.hero === "scores" ? (
                <ScoresArt />
              ) : study.hero === "punch" ? (
                <PunchArt />
              ) : study.hero === "badge" ? (
                <BadgeArt />
              ) : study.hero === "inbox" ? (
                <InboxArt />
              ) : (
                <div className={s.frame}>
                  <Image
                    {...study.hero}
                    alt={study.hero.alt}
                    sizes="(max-width: 1100px) 100vw, 50vw"
                    loading="eager"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className={s.butter}>
        <dl className={cx(s.in, s.facts)}>
          {project.metrics.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={cx(s.in, s.toolBar)}>
        <h2>Built with</h2>
        <ToolList project={project} />
      </div>

      {study.poster && (
        <section
          className={cx(s.in, s.sec, s.two, "scroll-mt-16")}
          id="video"
        >
          <div>
            <h2>{project.videoUrl ? "Watch it work" : "See it work"}</h2>
            <p className="mt-3">
              {project.videoUrl
                ? (study.videoNote ??
                  "A short video of the real system, with client details blurred.")
                : "I’m still making this video."}
            </p>
            {project.videoUrl && study.sounds && (
              <p className="mt-3 text-sm">
                Sounds, edited:{" "}
                {study.sounds.map((a, i) => (
                  <span key={a.href}>
                    {i > 0 && ", "}
                    <a className="underline underline-offset-4" href={a.href} target="_blank" rel="noopener noreferrer">
                      {a.name}
                    </a>{" "}
                    by {a.by} (
                    <a className="underline underline-offset-4" href={a.licenseHref} target="_blank" rel="noopener noreferrer">
                      {a.license}
                    </a>
                    )
                  </span>
                ))}
              </p>
            )}
          </div>
          <VideoPlayer
            src={project.videoUrl}
            poster={study.poster}
            title={project.title}
            length={study.videoLength}
          />
        </section>
      )}

      <section className={cx(s.in, s.sec, s.two)}>
        <h2>{study.why.title}</h2>
        <div>{paragraphs(study.why.text)}</div>
      </section>

      {study.team && (
        <section className={cx(s.in, s.sec)}>
          <h2>{study.team.title}</h2>
          <ul className={s.team}>
            {study.team.people.map((p) => (
              <li key={p.title}>
                <Image
                  src={`/brand/${p.image}.webp`}
                  alt=""
                  width={176}
                  height={176}
                  unoptimized
                />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {study.parts && (
        <section className={cx(s.in, s.sec)}>
          <h2>{study.parts.title}</h2>
          <div className={s.parts}>
            <div className={s.partShot}>
              <Image {...study.parts.image} alt={study.parts.image.alt} sizes="(max-width: 820px) 100vw, 50vw" />
            </div>
            <List items={study.parts.items} />
          </div>
        </section>
      )}

      <section className={cx(s.in, s.sec)}>
        <h2>{study.flow.title}</h2>
        <ol className={s.flow}>
          {study.flow.steps.map((step) => (
            <li key={step.title} className={step.on ? s.on : undefined}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {project.demoSlug && (
        <section className={cx(s.in, s.sec, "scroll-mt-16")} id="demo">
          <h2>Try it yourself</h2>
          <p className="mt-2">
            This is a working copy with sample data.{" "}
            <Link
              className="font-semibold underline underline-offset-4"
              href={`/demos/${project.demoSlug}`}
            >
              Open it full screen
            </Link>
          </p>
          <div className={s.demo}>
            <DemoEmbed slug={project.demoSlug} />
          </div>
          {study.timeTrackerWorkflows && (
            <div className={s.demo}>
              <TimeTrackerWorkflows />
            </div>
          )}
          {study.links && (
            <p className={s.links}>
              {study.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.label}
                </a>
              ))}
            </p>
          )}
        </section>
      )}

      {study.shots && (
        <section className={cx(s.in, s.sec)}>
          <h2>{study.shots.title}</h2>
          <div className={s.shots}>
            {study.shots.images.map((i) => (
              <ScreenshotCard key={i.src} src={i.src} label={i.label} />
            ))}
          </div>
        </section>
      )}

      {study.extra && (
        <section className={cx(s.in, s.sec, s.two)}>
          <h2>{study.extra.title}</h2>
          <List items={study.extra.items} />
        </section>
      )}

      <div className={s.forest}>
        <section className={cx(s.in, s.sec, s.two)}>
          <h2>{study.hardest.title}</h2>
          <div>{paragraphs(study.hardest.text)}</div>
        </section>
      </div>

      <section className={cx(s.in, s.sec, s.two)}>
        <h2>{study.checks.title}</h2>
        <List items={study.checks.items} />
      </section>
      <section className={cx(s.in, s.sec, s.two)}>
        <h2>Results so far</h2>
        <div>{paragraphs(study.results)}</div>
      </section>
      <section className={cx(s.in, s.sec, s.two)}>
        <h2>My role</h2>
        <div>
          <p>{study.role}</p>
          <p>
            <b>Client</b> {project.client}.
          </p>
          <p>
            <b>Built with</b> {project.stack.join(", ")}.
          </p>
        </div>
      </section>

      <div className={s.butter}>
        <Link
          className={cx(s.in, s.sec, s.next)}
          href={`/work/${study.next.slug}`}
        >
          <div>
            Next case study
            <h2>{study.next.title}</h2>
          </div>
          <Image
            src={study.next.image}
            alt=""
            width={study.next.width}
            height={study.next.height}
            sizes="40vw"
          />
        </Link>
      </div>
    </article>
  );
}
