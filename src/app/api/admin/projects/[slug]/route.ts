import { NextRequest, NextResponse } from "next/server";
import { deleteProject, getProjectBySlug, saveProject } from "@/lib/content";
import type { ProjectFrontmatter } from "@/lib/types";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_: NextRequest, { params }: RouteContext) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ project });
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  const { slug } = await params;
  const existing = await getProjectBySlug(slug);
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

  await saveProject(data, body.content ?? existing.content);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_: NextRequest, { params }: RouteContext) {
  const { slug } = await params;
  await deleteProject(slug);
  return NextResponse.json({ ok: true });
}
