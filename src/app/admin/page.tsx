import Container from "@/components/Container";
import Link from "next/link";
import { getAllArticles, getAllProjects } from "@/lib/content";
import LogoutButton from "@/components/LogoutButton";
import AdminEntityList from "@/components/AdminEntityList";
import { formatDate } from "@/lib/format";

export default function AdminDashboard() {
  const projects = getAllProjects();
  const articles = getAllArticles();

  return (
    <Container wide>
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Admin</h1>
          <p className="text-inklight text-sm mt-1">
            Edits write directly to markdown files in <code>content/</code>.
          </p>
        </div>
        <LogoutButton />
      </div>

      <section className="mb-12">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold">Projects</h2>
          <Link
            href="/admin/projects/new"
            className="font-mono text-xs border border-ink px-3 py-1.5 rounded-sm hover:bg-ink hover:text-paper transition-colors"
          >
            + new project
          </Link>
        </div>
        <AdminEntityList
          kind="project"
          apiBase="/api/admin/projects"
          editBase="/admin/projects"
          items={projects.map((p) => ({
            slug: p.slug,
            title: p.title,
            meta: `${p.status} , updated ${formatDate(p.dateUpdated)}`,
          }))}
        />
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold">Articles</h2>
          <Link
            href="/admin/articles/new"
            className="font-mono text-xs border border-ink px-3 py-1.5 rounded-sm hover:bg-ink hover:text-paper transition-colors"
          >
            + new article
          </Link>
        </div>
        <AdminEntityList
          kind="article"
          apiBase="/api/admin/articles"
          editBase="/admin/articles"
          items={articles.map((a) => ({
            slug: a.slug,
            title: a.title,
            meta: `${a.category} , ${formatDate(a.date)}`,
          }))}
        />
      </section>
    </div>
    </Container>
  );
}
