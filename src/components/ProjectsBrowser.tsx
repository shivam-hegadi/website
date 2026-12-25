"use client";

import { useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";
import type { Project, ProjectCategory, ProjectStatus } from "@/lib/types";

const CATEGORIES: ProjectCategory[] = [
  "3D Printing",
  "Electronics",
  "PCB Design",
  "CAD",
  "Programming",
  "Robotics",
];

const STATUSES: ProjectStatus[] = ["working", "in progress", "shelved"];

export default function ProjectsBrowser({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProjectCategory | "All">("All");
  const [status, setStatus] = useState<ProjectStatus | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      const matchesCategory = category === "All" || p.categories.includes(category);
      const matchesStatus = status === "All" || p.status === status;
      return matchesQuery && matchesCategory && matchesStatus;
    });
  }, [projects, query, category, status]);

  return (
    <div>
      <div className="mb-6 space-y-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects by name, tag, part..."
          className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent"
        />
        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-sans text-sm text-inklight mr-1">Category</span>
          {(["All", ...CATEGORIES] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`font-sans text-sm px-2 py-1 border rounded-sm transition-colors ${
                category === c
                  ? "border-accent text-accent"
                  : "border-line text-inklight hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-sans text-sm text-inklight mr-1">Status</span>
          {(["All", ...STATUSES] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`font-sans text-sm px-2 py-1 border rounded-sm transition-colors ${
                status === s
                  ? "border-accent text-accent"
                  : "border-line text-inklight hover:border-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-inklight font-sans py-10">
          Nothing matches that. Try a different search or filter.
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-5">
          {filtered.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      )}
    </div>
  );
}
