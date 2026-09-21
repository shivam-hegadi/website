import type { ProjectStatus } from "@/lib/types";

const STYLES: Record<ProjectStatus, string> = {
  working: "text-pine border-pine",
  "in progress": "text-copper border-copper",
  shelved: "text-inklight border-line",
};

const LABELS: Record<ProjectStatus, string> = {
  working: "working",
  "in progress": "in progress",
  shelved: "shelved",
};

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-xs px-2 py-0.5 border rounded-sm ${STYLES[status]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {LABELS[status]}
    </span>
  );
}
