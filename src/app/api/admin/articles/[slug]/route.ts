import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { deleteArticleFile, getArticleBySlug, writeArticleFile } from "@/lib/content";
import type { ArticleFrontmatter } from "@/lib/types";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_: NextRequest, { params }: RouteContext) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ article });
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  const { slug } = await params;
  const existing = getArticleBySlug(slug);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json();
  const data: ArticleFrontmatter = {
    title: body.title ?? existing.title,
    slug: existing.slug,
    date: body.date ?? existing.date,
    category: body.category ?? existing.category,
    tags: body.tags ?? existing.tags,
    cover: body.cover ?? existing.cover,
    excerpt: body.excerpt ?? existing.excerpt,
    relatedProjects: body.relatedProjects ?? existing.relatedProjects,
    relatedArticles: body.relatedArticles ?? existing.relatedArticles,
  };

  writeArticleFile(data, body.content ?? existing.content);
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_: NextRequest, { params }: RouteContext) {
  const { slug } = await params;
  deleteArticleFile(slug);
  revalidatePath("/blog");
  return NextResponse.json({ ok: true });
}
