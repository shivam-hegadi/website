import Link from "next/link";
import StatusBadge from "./StatusBadge";
import type { Project } from "@/lib/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col gap-2 border-2 border-ink p-4 shadow-[5px_5px_0_rgb(var(--ink))] hover:border-accent hover:shadow-[5px_5px_0_rgb(var(--accent))]"
    >
      <h3 className="font-sans font-bold leading-snug group-hover:text-accent">{project.title}</h3>
      <p className="text-[0.95rem] leading-relaxed">{project.summary}</p>
      <div className="mt-auto pt-1">
        <StatusBadge status={project.status} />
      </div>
    </Link>
  );
}
