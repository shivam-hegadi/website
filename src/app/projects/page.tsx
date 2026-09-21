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
        Everything here is something I built or am still building. Status tags show whether
        a project is working, in progress, or shelved.
      </p>
      <ProjectsBrowser projects={projects} />
    </div>
  );
}
