"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { SiteSettings, SocialLink } from "@/lib/settings";

function linksToText(links: SocialLink[]): string {
  return links.map((l) => `${l.label} | ${l.url}`).join("\n");
}

function textToLinks(text: string): SocialLink[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, url] = line.split("|").map((s) => s.trim());
      return { label: label || url || "link", url: url || label || "" };
    });
}

export default function SettingsForm({ settings }: { settings: SiteSettings }) {
  const router = useRouter();

  const [siteTitle, setSiteTitle] = useState(settings.siteTitle);
  const [tagline, setTagline] = useState(settings.tagline);
  const [authorName, setAuthorName] = useState(settings.authorName);
  const [bio, setBio] = useState(settings.bio);
  const [contactEmail, setContactEmail] = useState(settings.contactEmail);
  const [socialLinksText, setSocialLinksText] = useState(linksToText(settings.socialLinks));
  const [seoDescription, setSeoDescription] = useState(settings.seoDescription);
  const [ogImage, setOgImage] = useState(settings.ogImage);
  const [favicon, setFavicon] = useState(settings.favicon);
  const [showProjects, setShowProjects] = useState(settings.showProjects);
  const [showBlog, setShowBlog] = useState(settings.showBlog);
  const [showAbout, setShowAbout] = useState(settings.showAbout);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaved(false);
    setSaving(true);

    const payload = {
      siteTitle,
      tagline,
      authorName,
      bio,
      contactEmail,
      socialLinks: textToLinks(socialLinksText),
      seoDescription,
      ogImage,
      favicon,
      showProjects,
      showBlog,
      showAbout,
    };

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Could not save settings.");
        return;
      }
      setSaved(true);
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="font-mono text-xs uppercase tracking-widest text-inklight mb-3">
          Site identity
        </h2>
        <div className="space-y-4">
          <div>
            <label className="font-mono text-xs text-inklight block mb-1">site title</label>
            <input
              value={siteTitle}
              onChange={(e) => setSiteTitle(e.target.value)}
              className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-rust"
            />
          </div>
          <div>
            <label className="font-mono text-xs text-inklight block mb-1">
              tagline (shown above your name in the header)
            </label>
            <input
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-rust"
            />
          </div>
          <div>
            <label className="font-mono text-xs text-inklight block mb-1">author name</label>
            <input
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-rust"
            />
          </div>
          <div>
            <label className="font-mono text-xs text-inklight block mb-1">bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-rust"
            />
          </div>
          <div>
            <label className="font-mono text-xs text-inklight block mb-1">contact email</label>
            <input
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-rust"
            />
          </div>
          <div>
            <label className="font-mono text-xs text-inklight block mb-1">
              social links, one per line as: label | url
            </label>
            <textarea
              value={socialLinksText}
              onChange={(e) => setSocialLinksText(e.target.value)}
              rows={3}
              placeholder="GitHub | https://github.com/..."
              className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-rust font-mono"
            />
          </div>
        </div>
      </div>

      <div>
        <h2 className="font-mono text-xs uppercase tracking-widest text-inklight mb-3">
          SEO / metadata
        </h2>
        <div className="space-y-4">
          <div>
            <label className="font-mono text-xs text-inklight block mb-1">
              default meta description
            </label>
            <textarea
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              rows={2}
              className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-rust"
            />
          </div>
          <div>
            <label className="font-mono text-xs text-inklight block mb-1">
              default OG image path
            </label>
            <input
              value={ogImage}
              onChange={(e) => setOgImage(e.target.value)}
              placeholder="/images/og-default.png"
              className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-rust"
            />
          </div>
          <div>
            <label className="font-mono text-xs text-inklight block mb-1">favicon path</label>
            <input
              value={favicon}
              onChange={(e) => setFavicon(e.target.value)}
              placeholder="/favicon.ico"
              className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-rust"
            />
          </div>
        </div>
      </div>

      <div>
        <h2 className="font-mono text-xs uppercase tracking-widest text-inklight mb-3">
          Page visibility
        </h2>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showProjects}
              onChange={(e) => setShowProjects(e.target.checked)}
            />
            Show Projects page
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showBlog}
              onChange={(e) => setShowBlog(e.target.checked)}
            />
            Show Blog page
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showAbout}
              onChange={(e) => setShowAbout(e.target.checked)}
            />
            Show About page
          </label>
        </div>
      </div>

      {error && <p className="text-sm text-rust">{error}</p>}
      {saved && !error && <p className="text-sm text-inklight">Saved.</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="border border-ink px-4 py-2 rounded-sm font-mono text-sm hover:bg-ink hover:text-paper transition-colors disabled:opacity-50"
        >
          {saving ? "saving..." : "save settings"}
        </button>
      </div>
    </form>
  );
}
