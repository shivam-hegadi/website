import type { Metadata } from "next";
import Container from "@/components/Container";
import { getAllProjects } from "@/lib/content";
import ProjectsBrowser from "@/components/ProjectsBrowser";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const projects = getAllProjects();
  return (
    <Container>
      <h1 className="font-sans text-3xl font-bold mb-2">Projects</h1>
      <p className="text-inklight mb-8 max-w-2xl">
        Everything here is something I built or am still building. Each one says whether it is
        working, in progress, or shelved.
      </p>
      <ProjectsBrowser projects={projects} />
    </Container>
  );
}
