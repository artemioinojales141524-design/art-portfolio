import Image from "next/image";
import type { Project } from "@/lib/projects";
import { getTools } from "@/lib/tools";
import s from "./showcase.module.css";

/** Logo and name of each tool used in a case study. */
export function ToolList({ project }: { project: Project }) {
  const tools = getTools(project);
  if (!tools.length) return null;
  return (
    <ul className={s.tools} aria-label="Tools used">
      {tools.map((t) => (
        <li key={t.name}>
          <Image src={`/logos/${t.logo}`} alt="" width={24} height={24} unoptimized />
          {t.name}
        </li>
      ))}
    </ul>
  );
}
