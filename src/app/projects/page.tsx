import type { Metadata } from "next";
import { getAllProjects } from "@/lib/content";
import ProjectsBrowser from "@/components/ProjectsBrowser";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const projects = getAllProjects();
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Projects</h1>
      <p className="text-inklight mb-8 max-w-2xl">
        Everything here is something I actually built or am still building. Status tags tell
        you if it works, if it's still in progress, or if I gave up on it for now.
      </p>
      <ProjectsBrowser projects={projects} />
    </div>
  );
}
