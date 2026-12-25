import Container from "@/components/Container";
import ArticleForm from "@/components/ArticleForm";

export default function NewArticlePage() {
  return (
    <Container wide>
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">New article</h1>
      <ArticleForm />
    </div>
    </Container>
  );
}
