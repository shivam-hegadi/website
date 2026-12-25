import Container from "@/components/Container";
import ProjectForm from "@/components/ProjectForm";

export default function NewProjectPage() {
  return (
    <Container wide>
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">New project</h1>
      <ProjectForm />
    </div>
    </Container>
  );
}
