import ArticleForm from "@/components/ArticleForm";

export default function NewArticlePage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">New article</h1>
      <ArticleForm />
    </div>
  );
}
