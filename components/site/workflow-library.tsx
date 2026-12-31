"use client";

import Link from "next/link";
import { useId, useState } from "react";
import {
  Bell, Calendar, Check, ChevronDown, Clock, FileText, GitBranch, Mail,
  MessageSquare, Phone, RefreshCw, RotateCcw, Search, Sparkles, Tag, Ticket,
  UserRound, Zap, type LucideIcon,
} from "lucide-react";
import type { StepIcon, WorkflowGroup, WorkflowRow } from "@/lib/workflow-library";
import s from "./workflow-library.module.css";

const icons: Record<StepIcon, LucideIcon> = {
  ai: Sparkles,
  bell: Bell,
  branch: GitBranch,
  calendar: Calendar,
  call: Phone,
  clock: Clock,
  file: FileText,
  mail: Mail,
  start: Zap,
  sync: RefreshCw,
  tag: Tag,
  text: MessageSquare,
  ticket: Ticket,
  user: UserRound,
};

const matches = (row: WorkflowRow, q: string) =>
  [row.title, row.before, row.now, ...row.tools, ...row.steps.map((x) => x.label)]
    .join(" ")
    .toLowerCase()
    .includes(q);

const countOf = (rows: WorkflowRow[]) =>
  rows.reduce((n, r) => n + r.ids.length, 0);

export function WorkflowLibrary({ groups }: { groups: WorkflowGroup[] }) {
  const [active, setActive] = useState(groups[0].name);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(groups[0].rows[0].ids[0]);

  const q = query.trim().toLowerCase();
  const group = groups.find((g) => g.name === active) ?? groups[0];
  const rows = q
    ? groups.flatMap((g) => g.rows).filter((r) => matches(r, q))
    : group.rows;
  const count = countOf(rows);

  function pick(g: WorkflowGroup) {
    setActive(g.name);
    setQuery("");
    setOpen(g.rows[0].ids[0]);
  }

  return (
    <div className={s.library}>
      <div className={s.side}>
        <label className={s.search}>
          <Search aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search workflows"
            aria-label="Search workflows"
          />
        </label>
        <div className={s.groups} role="group" aria-label="Workflow groups">
          {groups.map((g) => (
            <button
              key={g.name}
              type="button"
              aria-pressed={!q && g.name === group.name}
              onClick={() => pick(g)}
            >
              {g.name} <span>{g.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className={s.head} aria-live="polite">
          <h2>{q ? "Search results" : group.name}</h2>
          <p>
            {count} {count === 1 ? "workflow" : "workflows"}
          </p>
        </div>
        {rows.length ? (
          <ul className={s.rows}>
            {rows.map((row) => (
              <Row
                key={row.ids[0]}
                row={row}
                open={open === row.ids[0]}
                onToggle={() =>
                  setOpen(open === row.ids[0] ? null : row.ids[0])
                }
              />
            ))}
          </ul>
        ) : (
          <p className={s.none}>
            Nothing matches “{query.trim()}”.{" "}
            <button type="button" onClick={() => setQuery("")}>
              Clear the search
            </button>
          </p>
        )}
      </div>
    </div>
  );
}

function Row({
  row,
  open,
  onToggle,
}: {
  row: WorkflowRow;
  open: boolean;
  onToggle: () => void;
}) {
  const [run, setRun] = useState(0);
  const id = useId();
  const first = row.steps[0].label;
  const last = row.steps[row.steps.length - 1].label;

  return (
    <li className={open ? s.open : undefined}>
      <h3>
        <button
          type="button"
          className={s.toggle}
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
        >
          <span className={s.title}>{row.title}</span>
          {!open && (
            <span className={s.short}>
              {first} <span aria-hidden>→</span>
              <span className="sr-only"> to </span> {last}
            </span>
          )}
          <ChevronDown aria-hidden />
        </button>
      </h3>
      <div id={id} hidden={!open} className={s.body}>
        {open && (
          <>
            <ol className={s.path} key={run}>
              {row.steps.map((step, i) => {
                const Icon = icons[step.icon];
                return (
                  <li
                    key={step.label}
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <Icon aria-hidden />
                    <span>{step.label}</span>
                    <Check aria-hidden className={s.done} />
                  </li>
                );
              })}
            </ol>
            <dl className={s.why}>
              <div>
                <dt>Before</dt>
                <dd>{row.before}</dd>
              </div>
              <div>
                <dt>Now</dt>
                <dd>{row.now}</dd>
              </div>
            </dl>
            <div className={s.foot}>
              <button type="button" onClick={() => setRun(run + 1)}>
                <RotateCcw aria-hidden /> Run again
              </button>
              {row.caseStudy && (
                <Link href={row.caseStudy}>Read the case study</Link>
              )}
              <span>
                {row.ids.length > 1 && `${row.ids.length} workflows, `}
                {row.tools.join(", ")}
              </span>
            </div>
          </>
        )}
      </div>
    </li>
  );
}
