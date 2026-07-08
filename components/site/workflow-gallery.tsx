"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { categoryStyle } from "@/lib/workflow-ui";
import { FlipCard } from "@/components/site/flip-card";
import type { Workflow } from "@/lib/workflows";

const ALL = "All";

export function WorkflowGallery({
  workflows,
  categories,
}: {
  workflows: Workflow[];
  categories: string[];
}) {
  const [active, setActive] = useState<string>(ALL);
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const wf of workflows) map[wf.category] = (map[wf.category] ?? 0) + 1;
    return map;
  }, [workflows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return workflows.filter((wf) => {
      if (active !== ALL && wf.category !== active) return false;
      if (!q) return true;
      const haystack = [
        wf.display_name,
        wf.category,
        wf.problem,
        wf.result,
        wf.stack.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [workflows, active, query]);

  return (
    <div>
      {/* Search */}
      <div className="relative mt-6 max-w-md">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search workflows, problems, tools…"
          aria-label="Search workflows"
          className="h-9 pl-8"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      {/* Category filter chips */}
      <div className="mt-4 flex flex-wrap gap-2">
        <FilterChip
          label={ALL}
          count={workflows.length}
          active={active === ALL}
          onClick={() => setActive(ALL)}
        />
        {categories.map((c) => (
          <FilterChip
            key={c}
            label={c}
            count={counts[c] ?? 0}
            active={active === c}
            dot={categoryStyle(c).dot}
            onClick={() => setActive(c)}
          />
        ))}
      </div>

      {/* Result meta */}
      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        Showing <span className="font-medium text-foreground">{filtered.length}</span>{" "}
        {filtered.length === 1 ? "workflow" : "workflows"}
        {active !== ALL && <> in {active}</>}
        {query && <> matching “{query}”</>}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((wf) => (
            <FlipCard key={wf.id} wf={wf} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-dashed p-12 text-center">
          <p className="font-medium">No workflows match your filters.</p>
          <button
            type="button"
            onClick={() => {
              setActive(ALL);
              setQuery("");
            }}
            className="mt-2 text-sm font-medium text-primary hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

function FilterChip({
  label,
  count,
  active,
  dot,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  dot?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      {dot && (
        <span
          className={cn(
            "size-2 rounded-full",
            active ? "bg-primary-foreground" : dot,
          )}
        />
      )}
      {label}
      <span
        className={cn(
          "tabular-nums",
          active ? "text-primary-foreground/80" : "text-muted-foreground/70",
        )}
      >
        {count}
      </span>
    </button>
  );
}
