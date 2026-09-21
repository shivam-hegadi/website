import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAllArticles, getArticleBySlug, slugify, writeArticleFile } from "@/lib/content";
import type { ArticleFrontmatter } from "@/lib/types";

export async function GET() {
  return NextResponse.json({ articles: getAllArticles() });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const slug = slugify(body.slug || body.title || "");
  if (!slug) {
    return NextResponse.json({ error: "Title or slug is required." }, { status: 400 });
  }
  if (getArticleBySlug(slug)) {
    return NextResponse.json({ error: "An article with that slug already exists." }, { status: 409 });
  }

  const now = new Date().toISOString().slice(0, 10);
  const data: ArticleFrontmatter = {
    title: body.title || "Untitled article",
    slug,
    date: body.date || now,
    category: body.category || "Notes",
    tags: body.tags || [],
    cover: body.cover || "/images/placeholder-article.svg",
    excerpt: body.excerpt || "",
    relatedProjects: body.relatedProjects || [],
    relatedArticles: body.relatedArticles || [],
  };

  writeArticleFile(data, body.content || "");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  return NextResponse.json({ ok: true, slug });
}
