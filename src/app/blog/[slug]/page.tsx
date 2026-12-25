import type { Metadata } from "next";
import Container from "@/components/Container";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleBySlug, getProjectBySlug } from "@/lib/content";
import { getSettings } from "@/lib/settings";
import MarkdownContent from "@/components/MarkdownContent";
import ArticleCard from "@/components/ArticleCard";
import ProjectCard from "@/components/ProjectCard";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  if (!(await getSettings()).showBlog) return {};
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const settings = await getSettings();
  if (!settings.showBlog) notFound();

  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const relatedProjects = settings.showProjects
    ? (
        await Promise.all((article.relatedProjects || []).map((slug) => getProjectBySlug(slug)))
      ).filter((p): p is NonNullable<typeof p> => p !== null)
    : [];

  const relatedArticles = (
    await Promise.all((article.relatedArticles || []).map((slug) => getArticleBySlug(slug)))
  ).filter((a): a is NonNullable<typeof a> => a !== null);

  return (
    <Container>
    <article>
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-sm text-inklight">{formatDate(article.date)}</span>
        </div>
        <h1 className="font-sans text-3xl font-bold mb-3 leading-tight">{article.title}</h1>
        <p className="text-inklight leading-relaxed max-w-2xl">{article.excerpt}</p>
      </div>

      {!article.cover.endsWith(".svg") && (
        <div className="aspect-[16/9] border border-line rounded-sm overflow-hidden relative mb-8 bg-line/20">
          <Image src={article.cover} alt={article.title} fill className="object-cover" priority />
        </div>
      )}

      <MarkdownContent content={article.content} />

      {relatedProjects.length > 0 && (
        <div className="mt-10 pt-6 border-t border-line">
          <h2 className="font-sans text-lg font-bold mb-4">Related projects</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {relatedProjects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      )}

      {relatedArticles.length > 0 && (
        <div className="mt-10 pt-6 border-t border-line">
          <h2 className="font-sans text-lg font-bold mb-2">Related articles</h2>
          <div>
            {relatedArticles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-10">
        <Link href="/blog" className="text-accent hover:underline">
          &larr; All writing
        </Link>
      </div>
    </article>
    </Container>
  );
}
