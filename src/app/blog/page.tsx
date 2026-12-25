import type { Metadata } from "next";
import Container from "@/components/Container";
import { getAllArticles } from "@/lib/content";
import { getSettings } from "@/lib/settings";
import { tryRead } from "@/lib/try-read";
import Unavailable from "@/components/Unavailable";
import ArticlesBrowser from "@/components/ArticlesBrowser";

export const metadata: Metadata = { title: "Writing" };

export default async function BlogPage() {
  const settings = await getSettings();
  if (!settings.showBlog) return <Unavailable title="Writing" />;

  const articles = await tryRead(getAllArticles);
  if (!articles) return <Unavailable title="Writing" />;
  return (
    <Container>
      <h1 className="font-sans text-3xl font-bold mb-2">Writing</h1>
      <p className="text-inklight mb-8 max-w-2xl">
        Writeups, build logs, tutorials, and notes on things I've learned. Mostly 3D
        printing: print settings, materials, troubleshooting, and design decisions.
      </p>
      <ArticlesBrowser articles={articles} />
    </Container>
  );
}
