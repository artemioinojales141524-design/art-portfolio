import type { Metadata } from "next";
import { CtaBanner } from "@/components/site/cta-banner";
import { DocLinkButton } from "@/components/site/doc-link-button";
import { WorkflowGallery } from "@/components/site/workflow-gallery";
import { getWorkflows, getWorkflowCategories } from "@/lib/workflows";

export const metadata: Metadata = {
  title: "GHL Workflows",
  description:
    "A filterable library of automation workflows built in GoHighLevel for home care and staffing agencies — click any card to see the problem it solves and the result.",
};

export default function WorkflowsPage() {
  const workflows = getWorkflows();
  const categories = getWorkflowCategories();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">GHL Workflows</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {workflows.length} automation workflows built for home care and staffing
        agencies, grouped by what they do. Names and details are generalized —
        no client data. Click any card to flip it and see the problem it solves
        and the result.
      </p>

      <p className="mt-4">
        ✅ <strong>See the actual build:</strong>{" "}
        <DocLinkButton href="https://drive.google.com/drive/folders/1gG86928iFOI7N0cw9Tj81v2w7vWIoqp1?usp=sharing">
          Click here
        </DocLinkButton>
      </p>

      <WorkflowGallery workflows={workflows} categories={categories} />

      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
