import { renderMarkdown } from "@/lib/content";

export default async function MarkdownContent({ content }: { content: string }) {
  const html = await renderMarkdown(content);
  return <div className="prose-journal" dangerouslySetInnerHTML={{ __html: html }} />;
}
