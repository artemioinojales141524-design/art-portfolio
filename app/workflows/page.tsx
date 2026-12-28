import type { Metadata } from "next";
import { CtaBanner } from "@/components/site/cta-banner";
import { WorkflowGallery } from "@/components/site/workflow-gallery";
import { getWorkflows, getWorkflowCategories } from "@/lib/workflows";

export const metadata: Metadata = {
  title: "GHL Workflows",
  description:
    "A filterable library of automation workflows built in and around GoHighLevel for home care, staffing, and marketing agencies. Click any card to see the problem it solves and the result.",
};

export default function WorkflowsPage() {
  const workflows = getWorkflows();
  const categories = getWorkflowCategories();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">GHL Workflows</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {workflows.length} automation workflows built for home care, staffing,
        and marketing agencies, grouped by what they do. Names and details are generalized,
        with no client data. Click any card to flip it and see the problem it
        solves and the result.
      </p>

      <WorkflowGallery workflows={workflows} categories={categories} />

      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
