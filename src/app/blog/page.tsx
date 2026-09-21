import type { Metadata } from "next";
import { getAllArticles } from "@/lib/content";
import { getSettings } from "@/lib/settings";
import ArticlesBrowser from "@/components/ArticlesBrowser";

export const metadata: Metadata = { title: "Blog" };
export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const settings = await getSettings();
  if (!settings.showBlog) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-2">Blog</h1>
        <p className="text-inklight max-w-2xl">
          This page is temporarily unavailable. Check back soon.
        </p>
      </div>
    );
  }

  const articles = await getAllArticles();
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Blog</h1>
      <p className="text-inklight mb-8 max-w-2xl">
        Writeups, build logs, tutorials, and notes on things I've learned. Mostly 3D
        printing: print settings, materials, troubleshooting, and design decisions.
      </p>
      <ArticlesBrowser articles={articles} />
    </div>
  );
}
