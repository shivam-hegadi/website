import type { Metadata } from "next";
import { getAllArticles } from "@/lib/content";
import ArticlesBrowser from "@/components/ArticlesBrowser";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  const articles = getAllArticles();
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Blog</h1>
      <p className="text-inklight mb-8 max-w-2xl">
        Writeups, build logs, tutorials, and notes on things I've learned. Mostly technical,
        occasionally just me complaining about a part that didn't fit.
      </p>
      <ArticlesBrowser articles={articles} />
    </div>
  );
}
