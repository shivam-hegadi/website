"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

type Item = {
  slug: string;
  title: string;
  meta: string;
};

export default function AdminEntityList({
  items,
  kind,
  apiBase,
  editBase,
}: {
  items: Item[];
  kind: string;
  apiBase: string;
  editBase: string;
}) {
  const router = useRouter();
  const [pending, setPending] = useState<string | null>(null);

  async function handleDelete(slug: string) {
    if (!confirm(`Delete this ${kind}? This removes the markdown file and can't be undone.`)) {
      return;
    }
    setPending(slug);
    try {
      await fetch(`${apiBase}/${slug}`, { method: "DELETE" });
      router.refresh();
    } finally {
      setPending(null);
    }
  }

  if (items.length === 0) {
    return <p className="text-sm text-inklight font-mono py-4">No {kind}s yet.</p>;
  }

  return (
    <ul className="divide-y divide-line border border-line rounded-sm">
      {items.map((item) => (
        <li key={item.slug} className="flex items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className="font-medium text-ink">{item.title}</p>
            <p className="font-mono text-xs text-inklight">{item.meta}</p>
          </div>
          <div className="flex gap-2 font-mono text-xs shrink-0">
            <Link
              href={`${editBase}/${item.slug}/edit`}
              className="border border-line px-2 py-1 rounded-sm hover:border-ink transition-colors"
            >
              edit
            </Link>
            <button
              onClick={() => handleDelete(item.slug)}
              disabled={pending === item.slug}
              className="border border-line px-2 py-1 rounded-sm hover:border-accent hover:text-accent transition-colors disabled:opacity-50"
            >
              {pending === item.slug ? "deleting..." : "delete"}
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
