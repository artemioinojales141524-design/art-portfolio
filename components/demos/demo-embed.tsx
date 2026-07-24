"use client";

import dynamic from "next/dynamic";

function DemoLoading() {
  return (
    <div className="flex h-64 items-center justify-center rounded-xl border bg-muted/30 text-sm text-muted-foreground">
      Loading demo…
    </div>
  );
}

// Demos are client-only and heavy (React Flow, Recharts) — lazy-load each
// so case study pages stay light until the demo scrolls into use.
const ComplianceDashboard = dynamic(
  () => import("@/components/demos/compliance-dashboard"),
  { ssr: false, loading: DemoLoading }
);
const EmailOrchestratorSim = dynamic(
  () => import("@/components/demos/email-orchestrator-sim"),
  { ssr: false, loading: DemoLoading }
);
const TimeTrackerDemo = dynamic(
  () => import("@/components/demos/time-tracker-demo"),
  { ssr: false, loading: DemoLoading }
);
const ResumeScoringSim = dynamic(
  () => import("@/components/demos/resume-scoring-sim"),
  { ssr: false, loading: DemoLoading }
);

export function DemoEmbed({ slug }: { slug: string }) {
  switch (slug) {
    case "compliance-dashboard":
      return <ComplianceDashboard />;
    case "email-orchestrator":
      return <EmailOrchestratorSim />;
    case "time-tracker":
      return <TimeTrackerDemo />;
    case "resume-scoring":
      return <ResumeScoringSim />;
    default:
      return null;
  }
}
