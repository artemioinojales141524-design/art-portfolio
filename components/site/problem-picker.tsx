"use client";

import Link from "next/link";
import { useState } from "react";
import look from "@/components/showcase/showcase.module.css";
import s from "./profile.module.css";

export interface Problem {
  name: string;
  before: string;
  now: string;
  href: string;
}

/** Pick an everyday problem and see how it was fixed. */
export function ProblemPicker({ problems }: { problems: Problem[] }) {
  const [active, setActive] = useState(0);
  const p = problems[active];

  return (
    <div className={s.pick}>
      <div
        role="group"
        aria-label="Choose a problem"
        className={s.glide}
        style={{ "--i": active, "--row": "48px" } as React.CSSProperties}
      >
        {problems.map((x, i) => (
          <button
            key={x.name}
            type="button"
            aria-pressed={i === active}
            data-on={i === active || undefined}
            onClick={() => setActive(i)}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div className={s.panel} aria-live="polite">
        <div key={p.name} className={s.answer}>
          <h3>{p.name}</h3>
          <dl>
            <div>
              <dt>Before</dt>
              <dd>{p.before}</dd>
            </div>
            <div>
              <dt>Now</dt>
              <dd>{p.now}</dd>
            </div>
          </dl>
          <Link className={look.btn} href={p.href}>
            Read the case study
          </Link>
        </div>
      </div>
    </div>
  );
}
