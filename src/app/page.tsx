import Link from "next/link";
import { getAllArticles, getAllProjects } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard";
import ArticleCard from "@/components/ArticleCard";
import Container from "@/components/Container";

export default function HomePage() {
  const projects = getAllProjects().slice(0, 4);
  const articles = getAllArticles().slice(0, 6);

  return (
    <div>
      <section className="bg-band text-white">
        <div className="mx-auto max-w-4xl px-5 pt-10 pb-14">
          <h1 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] max-w-[16ch]">
            Things I printed, soldered, and sometimes broke.
          </h1>
        </div>
      </section>

      <Container wide>
        <section className="mb-14">
          <h2 className="font-sans text-2xl font-bold mb-3">Recent writing</h2>
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
          <p className="mt-4">
            <Link href="/blog" className="text-accent underline underline-offset-4">
              All writing
            </Link>
          </p>
        </section>

        <section>
          <h2 className="font-sans text-2xl font-bold mb-5">Projects</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <p className="mt-6">
            <Link href="/projects" className="text-accent underline underline-offset-4">
              All projects
            </Link>
          </p>
        </section>
      </Container>
    </div>
  );
}
