import Link from "next/link";
import Tag from "./Tag";
import type { Article } from "@/lib/types";
import { formatDate } from "@/lib/format";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="group block py-5 border-b border-line last:border-b-0"
    >
      <div className="flex items-baseline justify-between gap-4 mb-1.5">
        <span className="font-mono text-xs text-inklight">{formatDate(article.date)}</span>
        <Tag>{article.category}</Tag>
      </div>
      <h3 className="text-lg font-bold text-ink group-hover:text-rust transition-colors mb-1.5">
        {article.title}
      </h3>
      <p className="text-sm text-inklight leading-relaxed">{article.excerpt}</p>
    </Link>
  );
}
