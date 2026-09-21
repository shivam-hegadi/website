import Link from "next/link";
import Image from "next/image";
import Tag from "./Tag";
import StatusBadge from "./StatusBadge";
import type { Project } from "@/lib/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block border border-line rounded-sm overflow-hidden bg-paper hover:border-rust transition-colors"
    >
      <div className="aspect-[16/10] border-b border-line bg-line/20 relative overflow-hidden">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="font-bold text-ink group-hover:text-rust transition-colors leading-snug">
            {project.title}
          </h3>
          <StatusBadge status={project.status} />
        </div>
        <p className="text-sm text-inklight leading-relaxed mb-3">{project.summary}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.categories.map((c) => (
            <Tag key={c}>{c}</Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
