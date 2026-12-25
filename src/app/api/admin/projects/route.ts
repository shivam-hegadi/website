import { NextRequest, NextResponse } from "next/server";
import { getAllProjects, getProjectBySlug, saveProject, slugify } from "@/lib/content";
import type { ProjectFrontmatter } from "@/lib/types";

export async function GET() {
  return NextResponse.json({ projects: await getAllProjects() });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const slug = slugify(body.slug || body.title || "");
  if (!slug) {
    return NextResponse.json({ error: "Title or slug is required." }, { status: 400 });
  }
  if (await getProjectBySlug(slug)) {
    return NextResponse.json({ error: "A project with that slug already exists." }, { status: 409 });
  }

  const now = new Date().toISOString().slice(0, 10);
  const data: ProjectFrontmatter = {
    title: body.title || "Untitled project",
    slug,
    summary: body.summary || "",
    status: body.status || "in progress",
    categories: body.categories || [],
    tags: body.tags || [],
    dateStarted: body.dateStarted || now,
    dateUpdated: body.dateUpdated || now,
    cover: body.cover || "/images/placeholder-project.svg",
    links: body.links || [],
    files: body.files || [],
    components: body.components || [],
  };

  await saveProject(data, body.content || "");
  return NextResponse.json({ ok: true, slug });
}
