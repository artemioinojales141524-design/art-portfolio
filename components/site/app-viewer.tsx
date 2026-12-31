"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { WebApp } from "@/lib/apps";
import s from "./app-viewer.module.css";

export function AppViewer({ apps }: { apps: WebApp[] }) {
  const [active, setActive] = useState(0);
  const app = apps[active];
  const name = app.shortName ?? app.name;

  return (
    <div className={s.viewer}>
      <div className={s.screen}>
        <div className={s.bar} aria-hidden>
          <i />
          <i />
          <i />
          <span>{name}</span>
        </div>
        <div className={s.stage}>
          {apps.map((a, i) => (
            <div
              key={a.name}
              className={s.shot}
              data-on={i === active || undefined}
              aria-hidden={i !== active}
            >
              <Image
                src={a.image}
                alt={a.alt}
                width={1280}
                height={800}
                sizes="(max-width: 960px) 92vw, 760px"
                loading="eager"
                fetchPriority={i === 0 ? "high" : "low"}
              />
              {a.labels.map((l) => (
                <span
                  key={l.text}
                  className={s.label}
                  style={{ left: `${l.x}%`, top: `${l.y}%` }}
                >
                  {l.text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className={s.thumbs} role="group" aria-label="Choose an app">
        {apps.map((a, i) => (
          <button
            key={a.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            <Image src={a.image} alt="" width={1280} height={800} sizes="220px" />
            <span>{a.shortName ?? a.name}</span>
          </button>
        ))}
      </div>

      <div className={s.info} aria-live="polite">
        <h2>{name}</h2>
        <p>{app.short}.</p>
        {app.external === false ? (
          <>
            <p className={s.tip}>
              <b>Private tool.</b> I can walk you through it on a call.
            </p>
            <Link className={s.btn} href={app.href}>
              See how it works
            </Link>
          </>
        ) : (
          <>
            {app.tryThis && (
              <p className={s.tip}>
                <b>Try this:</b> {app.tryThis}
              </p>
            )}
            {app.credentials && (
              <dl className={s.login}>
                <dt>Demo email</dt>
                <dd>
                  {app.credentials.email.split("@")[0]}
                  <wbr />@{app.credentials.email.split("@")[1]}
                </dd>
                <dt>Demo password</dt>
                <dd>{app.credentials.password}</dd>
              </dl>
            )}
            <a
              className={s.btn}
              href={app.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Launch app
              <span className="sr-only"> {name} in a new tab</span>
            </a>
          </>
        )}
        <details key={app.name} className={s.more}>
          <summary>More about this app</summary>
          <p>{app.body}</p>
          <p>
            <b>Built with:</b> {app.stack.join(", ")}
          </p>
        </details>
      </div>
    </div>
  );
}
