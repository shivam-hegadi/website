"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Project, ProjectCategory, ProjectStatus } from "@/lib/types";

const CATEGORIES: ProjectCategory[] = [
  "3D Printing",
  "Electronics",
  "PCB Design",
  "CAD",
  "Programming",
  "Robotics",
];

const STATUSES: ProjectStatus[] = ["working", "in progress", "shelved"];

function linksToText(links: { label: string; url: string }[]): string {
  return links.map((l) => `${l.label} | ${l.url}`).join("\n");
}

function textToLinks(text: string): { label: string; url: string }[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, url] = line.split("|").map((s) => s.trim());
      return { label: label || url || "link", url: url || label || "" };
    });
}

function filesToText(files: { name: string; url: string; note?: string }[]): string {
  return files.map((f) => `${f.name} | ${f.url} | ${f.note || ""}`).join("\n");
}

function textToFiles(text: string): { name: string; url: string; note?: string }[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name, url, note] = line.split("|").map((s) => (s ?? "").trim());
      return { name: name || url || "file", url: url || "", note: note || undefined };
    });
}

export default function ProjectForm({ project }: { project?: Project }) {
  const router = useRouter();
  const isEdit = Boolean(project);

  const [title, setTitle] = useState(project?.title || "");
  const [slug, setSlug] = useState(project?.slug || "");
  const [summary, setSummary] = useState(project?.summary || "");
  const [status, setStatus] = useState<ProjectStatus>(project?.status || "in progress");
  const [categories, setCategories] = useState<ProjectCategory[]>(project?.categories || []);
  const [tags, setTags] = useState((project?.tags || []).join(", "));
  const [dateStarted, setDateStarted] = useState(
    project?.dateStarted || new Date().toISOString().slice(0, 10)
  );
  const [dateUpdated, setDateUpdated] = useState(
    project?.dateUpdated || new Date().toISOString().slice(0, 10)
  );
  const [cover, setCover] = useState(project?.cover || "/images/placeholder-project.svg");
  const [linksText, setLinksText] = useState(linksToText(project?.links || []));
  const [filesText, setFilesText] = useState(filesToText(project?.files || []));
  const [components, setComponents] = useState((project?.components || []).join("\n"));
  const [content, setContent] = useState(
    project?.content ||
      [
        "## What I was trying to make",
        "",
        "## Design process",
        "",
        "## Electronics and components",
        "",
        "## Build process",
        "",
        "## Problems and failed attempts",
        "",
        "## What changed between versions",
        "",
        "## Final result",
        "",
      ].join("\n")
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function toggleCategory(c: ProjectCategory) {
    setCategories((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const payload = {
      title,
      slug,
      summary,
      status,
      categories,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      dateStarted,
      dateUpdated,
      cover,
      links: textToLinks(linksText),
      files: textToFiles(filesText),
      components: components.split("\n").map((c) => c.trim()).filter(Boolean),
      content,
    };

    try {
      const res = await fetch(
        isEdit ? `/api/admin/projects/${project!.slug}` : "/api/admin/projects",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Could not save.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="font-mono text-xs text-inklight block mb-1">title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent"
          required
        />
      </div>

      <div>
        <label className="font-mono text-xs text-inklight block mb-1">
          slug {isEdit && "(locked after creation)"}
        </label>
        <input
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          disabled={isEdit}
          placeholder="leave blank to generate from title"
          className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent disabled:opacity-60"
        />
      </div>

      <div>
        <label className="font-mono text-xs text-inklight block mb-1">summary</label>
        <textarea
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          rows={2}
          className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent"
        />
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="font-mono text-xs text-inklight block mb-1">status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ProjectStatus)}
            className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="font-mono text-xs text-inklight block mb-1">date started</label>
          <input
            type="date"
            value={dateStarted}
            onChange={(e) => setDateStarted(e.target.value)}
            className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent"
          />
        </div>
        <div>
          <label className="font-mono text-xs text-inklight block mb-1">date updated</label>
          <input
            type="date"
            value={dateUpdated}
            onChange={(e) => setDateUpdated(e.target.value)}
            className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent"
          />
        </div>
      </div>

      <div>
        <label className="font-mono text-xs text-inklight block mb-1">categories</label>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              type="button"
              key={c}
              onClick={() => toggleCategory(c)}
              className={`font-mono text-xs px-2 py-1 border rounded-sm transition-colors ${
                categories.includes(c)
                  ? "border-accent text-accent"
                  : "border-line text-inklight hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="font-mono text-xs text-inklight block mb-1">
          tags (comma separated)
        </label>
        <input
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent"
        />
      </div>

      <div>
        <label className="font-mono text-xs text-inklight block mb-1">
          cover image path (put the file in /public/images)
        </label>
        <input
          value={cover}
          onChange={(e) => setCover(e.target.value)}
          className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent"
        />
      </div>

      <div>
        <label className="font-mono text-xs text-inklight block mb-1">
          components, one per line
        </label>
        <textarea
          value={components}
          onChange={(e) => setComponents(e.target.value)}
          rows={4}
          className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent font-mono"
        />
      </div>

      <div>
        <label className="font-mono text-xs text-inklight block mb-1">
          links, one per line as: label | url
        </label>
        <textarea
          value={linksText}
          onChange={(e) => setLinksText(e.target.value)}
          rows={3}
          placeholder="GitHub | https://github.com/..."
          className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent font-mono"
        />
      </div>

      <div>
        <label className="font-mono text-xs text-inklight block mb-1">
          files, one per line as: name | url | note
        </label>
        <textarea
          value={filesText}
          onChange={(e) => setFilesText(e.target.value)}
          rows={3}
          placeholder="Enclosure STL | /files/enclosure.stl | fits M3 heat-set inserts"
          className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent font-mono"
        />
      </div>

      <div>
        <label className="font-mono text-xs text-inklight block mb-1">
          content (markdown, use ## headings for sections)
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={20}
          className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent font-mono leading-relaxed"
        />
      </div>

      {error && <p className="text-sm text-accent">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="border border-ink px-4 py-2 rounded-sm font-mono text-sm hover:bg-ink hover:text-paper transition-colors disabled:opacity-50"
        >
          {saving ? "saving..." : isEdit ? "save changes" : "create project"}
        </button>
      </div>
    </form>
  );
}
