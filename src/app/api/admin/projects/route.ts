import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAllProjects, getProjectBySlug, slugify, writeProjectFile } from "@/lib/content";
import type { ProjectFrontmatter } from "@/lib/types";

export async function GET() {
  return NextResponse.json({ projects: getAllProjects() });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const slug = slugify(body.slug || body.title || "");
  if (!slug) {
    return NextResponse.json({ error: "Title or slug is required." }, { status: 400 });
  }
  if (getProjectBySlug(slug)) {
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

  writeProjectFile(data, body.content || "");
  revalidatePath("/projects");
  revalidatePath(`/projects/${slug}`);
  return NextResponse.json({ ok: true, slug });
}
