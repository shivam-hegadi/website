import Link from "next/link";
import { getAllArticles, getAllProjects } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard";
import ArticleCard from "@/components/ArticleCard";

export default function HomePage() {
  const projects = getAllProjects().slice(0, 4);
  const articles = getAllArticles().slice(0, 3);

  return (
    <div>
      <section className="mb-16">
        <h1 className="font-mono text-xs uppercase tracking-widest text-rust mb-6">
          3D printing, electronics, CAD
        </h1>
        <div className="flex gap-3 font-mono text-sm">
          <Link
            href="/projects"
            className="border border-ink px-4 py-2 rounded-sm hover:bg-ink hover:text-paper transition-colors"
          >
            See my projects
          </Link>
          <Link
            href="/blog"
            className="border border-line px-4 py-2 rounded-sm hover:border-ink transition-colors"
          >
            Read the blog
          </Link>
        </div>
      </section>

      <section className="mb-16">
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="text-lg font-bold">Recent projects</h2>
          <Link href="/projects" className="font-mono text-xs text-rust hover:underline">
            all projects &rarr;
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-2">
          <h2 className="text-lg font-bold">Latest writing</h2>
          <Link href="/blog" className="font-mono text-xs text-rust hover:underline">
            all articles &rarr;
          </Link>
        </div>
        <div>
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>
    </div>
  );
}
