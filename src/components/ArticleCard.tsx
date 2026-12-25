import Link from "next/link";
import type { Article } from "@/lib/types";
import { formatDate } from "@/lib/format";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="group flex flex-col sm:flex-row sm:gap-6 py-3 border-b border-line motion-safe:transition-[padding,border-color] hover:border-accent motion-safe:hover:pl-2"
    >
      <time dateTime={article.date} className="shrink-0 sm:w-28 text-inklight tabular-nums">
        {formatDate(article.date)}
      </time>
      <span className="group-hover:text-accent group-hover:underline underline-offset-4">
        {article.title}
      </span>
    </Link>
  );
}
