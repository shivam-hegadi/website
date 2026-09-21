import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { deleteProjectFile, getProjectBySlug, writeProjectFile } from "@/lib/content";
import type { ProjectFrontmatter } from "@/lib/types";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_: NextRequest, { params }: RouteContext) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ project });
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  const { slug } = await params;
  const existing = getProjectBySlug(slug);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json();
  const data: ProjectFrontmatter = {
    title: body.title ?? existing.title,
    slug: existing.slug,
    summary: body.summary ?? existing.summary,
    status: body.status ?? existing.status,
    categories: body.categories ?? existing.categories,
    tags: body.tags ?? existing.tags,
    dateStarted: body.dateStarted ?? existing.dateStarted,
    dateUpdated: body.dateUpdated ?? new Date().toISOString().slice(0, 10),
    cover: body.cover ?? existing.cover,
    links: body.links ?? existing.links,
    files: body.files ?? existing.files,
    components: body.components ?? existing.components,
  };

  writeProjectFile(data, body.content ?? existing.content);
  revalidatePath("/projects");
  revalidatePath(`/projects/${slug}`);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_: NextRequest, { params }: RouteContext) {
  const { slug } = await params;
  deleteProjectFile(slug);
  revalidatePath("/projects");
  return NextResponse.json({ ok: true });
}
