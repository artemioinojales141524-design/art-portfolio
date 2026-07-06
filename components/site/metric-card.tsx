import type { ProjectMetric } from "@/lib/projects";

export function MetricCard({ metric }: { metric: ProjectMetric }) {
  const isPlaceholder = metric.value.includes("[METRIC]");
  return (
    <div className="rounded-lg border bg-card p-4">
      <p className="text-2xl font-semibold tracking-tight text-primary">
        {isPlaceholder ? "—" : metric.value}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{metric.label}</p>
    </div>
  );
}
