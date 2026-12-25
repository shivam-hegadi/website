import type { Metadata } from "next";
import Container from "@/components/Container";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllArticles, getProjectBySlug } from "@/lib/content";
import { getSettings } from "@/lib/settings";
import MarkdownContent from "@/components/MarkdownContent";
import StatusBadge from "@/components/StatusBadge";
import ArticleCard from "@/components/ArticleCard";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  if (!(await getSettings()).showProjects) return {};
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const settings = await getSettings();
  if (!settings.showProjects) notFound();

  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const allArticles = settings.showBlog ? await getAllArticles() : [];
  const relatedArticles = allArticles.filter((a) =>
    (a.relatedProjects || []).includes(project.slug)
  );

  return (
    <Container>
    <article>
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <StatusBadge status={project.status} />
        </div>
        <h1 className="font-sans text-3xl font-bold mb-3 leading-tight">{project.title}</h1>
        <p className="text-inklight leading-relaxed max-w-2xl mb-3">{project.summary}</p>
        <div className="text-sm text-inklight flex flex-wrap gap-x-4 gap-y-1">
          <span>started {formatDate(project.dateStarted)}</span>
          <span>updated {formatDate(project.dateUpdated)}</span>
        </div>
      </div>

      {!project.cover.endsWith(".svg") && (
        <div className="aspect-[16/9] border border-line rounded-sm overflow-hidden relative mb-8 bg-line/20">
          <Image src={project.cover} alt={project.title} fill className="object-cover" priority />
        </div>
      )}

      {(project.links.length > 0 || project.components?.length || project.files.length > 0) && (
        <div className="grid sm:grid-cols-3 gap-5 mb-10 border-y border-line py-4 text-[0.95rem]">
          {project.links.length > 0 && (
            <div>
              <h3 className="font-sans text-sm font-bold mb-2">
                Links
              </h3>
              <ul className="space-y-1">
                {project.links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {project.components && project.components.length > 0 && (
            <div>
              <h3 className="font-sans text-sm font-bold mb-2">
                Components
              </h3>
              <ul className="space-y-1 text-ink">
                {project.components.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}
          {project.files.length > 0 && (
            <div>
              <h3 className="font-sans text-sm font-bold mb-2">
                Files
              </h3>
              <ul className="space-y-1">
                {project.files.map((f) => (
                  <li key={f.url}>
                    <a href={f.url} className="text-accent hover:underline">
                      {f.name}
                    </a>
                    {f.note && <span className="text-inklight"> , {f.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <MarkdownContent content={project.content} />

      {relatedArticles.length > 0 && (
        <div className="mt-10 pt-6 border-t border-line">
          <h2 className="font-sans text-lg font-bold mb-2">Written about this project</h2>
          <div>
            {relatedArticles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-10">
        <Link href="/projects" className="text-accent hover:underline">
          &larr; All projects
        </Link>
      </div>
    </article>
    </Container>
  );
}
