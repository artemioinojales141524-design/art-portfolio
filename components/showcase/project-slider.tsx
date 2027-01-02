"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { workCards } from "@/lib/work-cards";
import { BadgeArt, DoorsArt, InboxArt, PunchArt, ScoresArt, TicketsArt } from "./hero-art";
import s from "./project-slider.module.css";

// Which drawing or crop each project uses. Colors alternate green and yellow.
const looks: Record<string, { art: string; draw?: () => React.ReactNode }> = {
  "spotlight-studio": { art: s.desks },
  "home-page-leads": { art: s.drawing, draw: DoorsArt },
  "highlevel-help-desk": { art: s.drawing, draw: TicketsArt },
  "caregiver-compliance-dashboard": { art: s.drawing, draw: BadgeArt },
  "resume-scoring-pipeline": { art: s.drawing, draw: ScoresArt },
  "va-time-tracker": { art: s.drawing, draw: () => <PunchArt onButter /> },
  "ai-email-orchestrator": { art: s.drawing, draw: () => <InboxArt onButter /> },
};

const [studio, ...others] = workCards;
const slides = [
  {
    ...studio,
    slug: "intro",
    title: "Hi, I’m Art",
    image: "/brand/art-cutout.webp",
    width: 928,
    height: 912,
    alt: "Art Inojales",
  },
  studio,
  ...others,
];
const MOVE = 950;
const WAIT = 3500;

export function ProjectSlider() {
  const root = useRef<HTMLElement>(null);
  const busy = useRef(false);
  // order[0] fills the screen, the rest wait as cards.
  const [order, setOrder] = useState(() => slides.map((_, i) => i));
  // The slide being covered (forward) or shrinking back into a card (back).
  const [old, setOld] = useState<{ id: number; back: boolean } | null>(null);
  // A new number re-creates a slide in its new place without sliding there.
  const [fresh, setFresh] = useState(() => slides.map(() => 0));
  const [playing, setPlaying] = useState(true);

  const renew = (id: number) =>
    setFresh((f) => f.map((n, i) => (i === id ? n + 1 : n)));

  function show(id: number, back = false) {
    const from = order[0];
    if (busy.current || id === from) return;
    busy.current = true;
    const rest = order.filter((n) => n !== id && n !== from);
    if (back) renew(id);
    setOrder(back ? [id, from, ...rest] : [id, ...rest, from]);
    setOld({ id: from, back });
    window.setTimeout(() => {
      if (!back) renew(from);
      setOld(null);
      busy.current = false;
    }, MOVE);
  }

  function pick(id: number, back = false) {
    setPlaying(false);
    show(id, back);
  }

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(function tick() {
      const el = root.current;
      if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const reading =
        document.hidden ||
        el.getBoundingClientRect().bottom < 300 ||
        el.querySelector("[data-hold]:hover, :focus-visible");
      if (reading) again = window.setTimeout(tick, 700);
      else show(order[1]);
    }, WAIT);
    let again = 0;
    return () => {
      clearTimeout(t);
      clearTimeout(again);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order, playing]);

  const swipe = useRef(0);
  const active = order[0];
  const onButter = active % 2 === 1;

  return (
    <div className={s.wrap}>
      <section
        ref={root}
        className={s.stage}
        aria-label="Art’s projects"
        onTouchStart={(e) => (swipe.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - swipe.current;
          if (d < -50) pick(order[1]);
          else if (d > 50) pick(order[order.length - 1], true);
        }}
      >
        {slides.map((p, i) => {
          const full = i === active || (old?.id === i && !old.back);
          const look = looks[p.slug];
          const Draw = look?.draw;
          const art = p.slug === "intro" ? s.me : (look?.art ?? s.screen);
          const cls = [
            s.panel,
            i % 2 ? s.butter : s.forest,
            full ? s.full : s.card,
            i === active && old && !old.back && s.rising,
            old?.id === i && old.back && s.rising,
            i === active && s.active,
          ];
          return (
            <div
              key={`${p.slug}-${fresh[i]}`}
              className={cls.filter(Boolean).join(" ")}
              style={
                {
                  "--slot": Math.max(order.indexOf(i) - 1, 0),
                  "--r": p.height / p.width,
                } as CSSProperties
              }
            >
              <div className={`${s.art} ${art}`} aria-hidden={!full}>
                {Draw ? (
                  <Draw />
                ) : (
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes={
                    i === 0
                      ? "(max-width: 820px) 80vw, 45vw"
                      : p.cutout
                        ? "(max-width: 820px) 170vw, 90vw"
                        : "(max-width: 820px) 110vw, 62vw"
                  }
                    loading="eager"
                    fetchPriority={i === 0 ? "high" : "auto"}
                  />
                )}
              </div>
              <div className={s.text} inert={i !== active} data-hold>
                {i === 0 ? (
                  <>
                    <h1>I build the systems that do your team’s repeat work.</h1>
                    <p>
                      I’m Art Inojales. I work in HighLevel, n8n and Claude, and
                      you can try most of these projects yourself.
                    </p>
                    <div className={s.acts}>
                      <a className={s.btn} href="#work">
                        See the work
                      </a>
                      <Link className={`${s.btn} ${s.ghost}`} href="/hire">
                        I’m hiring
                      </Link>
                    </div>
                  </>
                ) : (
                  <>
                    <h2>{p.title}</h2>
                    <p>
                      {p.line} <b>{p.result}</b>
                    </p>
                    <div className={s.acts}>
                      <Link className={s.btn} href={`/work/${p.slug}`}>
                        Read the case study
                      </Link>
                    </div>
                  </>
                )}
              </div>
              <button
                type="button"
                className={s.open}
                data-hold
                inert={full}
                aria-label={`Show ${p.title}`}
                onClick={(e) => {
                  const next = e.currentTarget.parentElement;
                  pick(i);
                  window.setTimeout(
                    () => next?.querySelector("a")?.focus({ preventScroll: true }),
                    MOVE + 50,
                  );
                }}
              >
                <span>{p.title}</span>
              </button>
            </div>
          );
        })}

        <div className={`${s.controls} ${onButter ? s.dark : ""}`} data-hold>
          <button type="button" aria-label="Previous project" onClick={() => pick(order[order.length - 1], true)}>
            <svg viewBox="0 0 24 24"><path d="m14.5 6-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label="Next project" onClick={() => pick(order[1])}>
            <svg viewBox="0 0 24 24"><path d="m9.5 6 6 6-6 6" /></svg>
          </button>
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)}>
            <svg viewBox="0 0 24 24">
              <path d={playing ? "M9 7v10M15 7v10" : "M9 6.5v11l8.5-5.5Z"} />
            </svg>
          </button>
          <span className={s.line} aria-hidden>
            <i style={{ scale: `${(active + 1) / slides.length} 1` }} />
          </span>
          <span className={s.count}>
            {active + 1} of {slides.length}
          </span>
        </div>
      </section>
    </div>
  );
}
