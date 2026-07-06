import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Project } from "@/lib/projects";

const categoryLabels: Record<Project["category"], string> = {
  ghl: "GoHighLevel",
  n8n: "n8n",
  apps_script: "Apps Script",
  hybrid: "Hybrid stack",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block h-full">
      <Card className="h-full transition-shadow group-hover:shadow-md">
        <CardHeader>
          <Badge variant="secondary">{categoryLabels[project.category]}</Badge>
          <CardTitle className="mt-2 text-lg">{project.title}</CardTitle>
          <CardDescription>{project.summary}</CardDescription>
        </CardHeader>
        <CardContent className="mt-auto">
          <p className="text-sm font-medium text-muted-foreground">
            {project.outcome}
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
            View the system
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
