import Container from "@/components/Container";
import { notFound } from "next/navigation";
import { getArticleBySlug } from "@/lib/content";
import ArticleForm from "@/components/ArticleForm";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <Container wide>
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Edit article</h1>
      <ArticleForm article={article} />
    </div>
    </Container>
  );
}
