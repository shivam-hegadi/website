import Container from "@/components/Container";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/content";
import ProjectForm from "@/components/ProjectForm";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <Container wide>
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Edit project</h1>
      <ProjectForm project={project} />
    </div>
    </Container>
  );
}
