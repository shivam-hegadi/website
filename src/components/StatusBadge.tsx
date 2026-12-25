import type { ProjectStatus } from "@/lib/types";

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  return <span className="text-sm text-inklight capitalize">{status}</span>;
}
