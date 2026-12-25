"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Article, ProjectCategory } from "@/lib/types";

const CATEGORIES: (ProjectCategory | "Notes")[] = [
  "3D Printing",
  "Electronics",
  "PCB Design",
  "CAD",
  "Programming",
  "Robotics",
  "Notes",
];

export default function ArticleForm({ article }: { article?: Article }) {
  const router = useRouter();
  const isEdit = Boolean(article);

  const [title, setTitle] = useState(article?.title || "");
  const [slug, setSlug] = useState(article?.slug || "");
  const [date, setDate] = useState(article?.date || new Date().toISOString().slice(0, 10));
  const [category, setCategory] = useState<ProjectCategory | "Notes">(
    article?.category || "Notes"
  );
  const [tags, setTags] = useState((article?.tags || []).join(", "));
  const [cover, setCover] = useState(article?.cover || "/images/placeholder-article.svg");
  const [excerpt, setExcerpt] = useState(article?.excerpt || "");
  const [relatedProjects, setRelatedProjects] = useState(
    (article?.relatedProjects || []).join(", ")
  );
  const [relatedArticles, setRelatedArticles] = useState(
    (article?.relatedArticles || []).join(", ")
  );
  const [content, setContent] = useState(article?.content || "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const payload = {
      title,
      slug,
      date,
      category,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      cover,
      excerpt,
      relatedProjects: relatedProjects.split(",").map((s) => s.trim()).filter(Boolean),
      relatedArticles: relatedArticles.split(",").map((s) => s.trim()).filter(Boolean),
      content,
    };

    try {
      const res = await fetch(
        isEdit ? `/api/admin/articles/${article!.slug}` : "/api/admin/articles",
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

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="font-mono text-xs text-inklight block mb-1">date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent"
          />
        </div>
        <div>
          <label className="font-mono text-xs text-inklight block mb-1">category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ProjectCategory | "Notes")}
            className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="font-mono text-xs text-inklight block mb-1">excerpt</label>
        <textarea
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          rows={2}
          className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent"
        />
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

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="font-mono text-xs text-inklight block mb-1">
            related project slugs (comma separated)
          </label>
          <input
            value={relatedProjects}
            onChange={(e) => setRelatedProjects(e.target.value)}
            className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent font-mono"
          />
        </div>
        <div>
          <label className="font-mono text-xs text-inklight block mb-1">
            related article slugs (comma separated)
          </label>
          <input
            value={relatedArticles}
            onChange={(e) => setRelatedArticles(e.target.value)}
            className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent font-mono"
          />
        </div>
      </div>

      <div>
        <label className="font-mono text-xs text-inklight block mb-1">
          content (markdown, use ## headings, ```lang for code blocks)
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={22}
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
          {saving ? "saving..." : isEdit ? "save changes" : "create article"}
        </button>
      </div>
    </form>
  );
}
