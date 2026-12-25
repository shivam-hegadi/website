import Link from "next/link";
import { getAllArticles, getAllProjects } from "@/lib/content";
import { getSettings } from "@/lib/settings";
import { tryRead } from "@/lib/try-read";
import ProjectCard from "@/components/ProjectCard";
import ArticleCard from "@/components/ArticleCard";
import Container from "@/components/Container";
import PrintingVase from "@/components/PrintingVase";

export default async function HomePage() {
  const settings = await getSettings();
  const projects = settings.showProjects ? await tryRead(getAllProjects) : [];
  const articles = settings.showBlog ? await tryRead(getAllArticles) : [];

  return (
    <div>
      <section className="bg-band text-white">
        <div className="mx-auto max-w-4xl px-5 pt-6 pb-10">
          <h1 className="sr-only">{settings.authorName}</h1>
          <PrintingVase />
        </div>
      </section>

      <Container wide>
        {(projects === null || articles === null) && (
          <p className="mb-8 text-inklight">Some content is temporarily unavailable.</p>
        )}

        {projects && projects.length > 0 && (
          <section className="mb-14 rise">
            <h2 className="font-sans text-2xl font-bold mb-5">Projects</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {projects.slice(0, 4).map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
            <p className="mt-6">
              <Link href="/projects" className="text-accent underline underline-offset-4">
                All projects
              </Link>
            </p>
          </section>
        )}

        {articles && articles.length > 0 && (
          <section className="rise [animation-delay:150ms]">
            <h2 className="font-sans text-2xl font-bold mb-3">Recent writing</h2>
            {articles.slice(0, 6).map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
            <p className="mt-4">
              <Link href="/blog" className="text-accent underline underline-offset-4">
                All writing
              </Link>
            </p>
          </section>
        )}
      </Container>
    </div>
  );
}
