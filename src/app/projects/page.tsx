import type { Metadata } from "next";
import { getAllProjects } from "@/lib/content";
import { getSettings } from "@/lib/settings";
import ProjectsBrowser from "@/components/ProjectsBrowser";

export const metadata: Metadata = { title: "Projects" };
export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const settings = await getSettings();
  if (!settings.showProjects) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-2">Projects</h1>
        <p className="text-inklight max-w-2xl">
          This page is temporarily unavailable. Check back soon.
        </p>
      </div>
    );
  }

  const projects = await getAllProjects();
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
