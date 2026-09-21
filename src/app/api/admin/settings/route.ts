import { NextRequest, NextResponse } from "next/server";
import { getSettings, updateSettings } from "@/lib/settings";

export async function GET() {
  return NextResponse.json({ settings: await getSettings() });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const settings = await updateSettings({
    siteTitle: body.siteTitle,
    tagline: body.tagline,
    authorName: body.authorName,
    bio: body.bio,
    contactEmail: body.contactEmail,
    socialLinks: body.socialLinks,
    seoDescription: body.seoDescription,
    ogImage: body.ogImage,
    favicon: body.favicon,
    showProjects: body.showProjects,
    showBlog: body.showBlog,
    showAbout: body.showAbout,
  });
  return NextResponse.json({ ok: true, settings });
}
