"use client";

import { useMemo, useState } from "react";
import ArticleCard from "./ArticleCard";
import type { Article } from "@/lib/types";

export default function ArticlesBrowser({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const set = new Set(articles.map((a) => a.category));
    return ["All", ...Array.from(set)];
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q));
      const matchesCategory = category === "All" || a.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [articles, query, category]);

  return (
    <div>
      <div className="mb-6 space-y-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles..."
          className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent"
        />
        {categories.length > 2 && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="font-sans text-sm text-inklight mr-1">Category</span>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`font-sans text-sm px-2 py-1 border rounded-sm transition-colors ${
                category === c
                  ? "border-accent text-accent"
                  : "border-line text-inklight hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-inklight font-sans py-10">
          Nothing matches that. Try a different search or filter.
        </p>
      ) : (
        <div>
          {filtered.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      )}
    </div>
  );
}
