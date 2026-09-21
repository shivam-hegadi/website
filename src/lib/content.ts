import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import type { Article, ArticleFrontmatter, Project, ProjectFrontmatter } from "./types";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");
const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function readSlugFile(dir: string, slug: string): { data: Record<string, unknown>; content: string } | null {
  const file = path.join(dir, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return { data, content };
}

function listSlugs(dir: string): string[] {
  ensureDir(dir);
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function getAllProjects(): Project[] {
  const slugs = listSlugs(PROJECTS_DIR);
  const projects = slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is Project => p !== null);
  return projects.sort(
    (a, b) => new Date(b.dateUpdated).getTime() - new Date(a.dateUpdated).getTime()
  );
}

export function getProjectBySlug(slug: string): Project | null {
  const file = readSlugFile(PROJECTS_DIR, slug);
  if (!file) return null;
  const data = file.data as ProjectFrontmatter;
  return { ...data, slug: data.slug || slug, content: file.content };
}

export function getAllArticles(): Article[] {
  const slugs = listSlugs(ARTICLES_DIR);
  const articles = slugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is Article => a !== null);
  return articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getArticleBySlug(slug: string): Article | null {
  const file = readSlugFile(ARTICLES_DIR, slug);
  if (!file) return null;
  const data = file.data as ArticleFrontmatter;
  return { ...data, slug: data.slug || slug, content: file.content };
}

export async function renderMarkdown(markdown: string): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSlug)
    .use(rehypeHighlight)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);
  return String(result);
}

function frontmatterToYaml(data: Record<string, unknown>): string {
  const lines: string[] = [];
  for (const [key, value] of Object.entries(data)) {
    if (Array.isArray(value)) {
      if (value.length === 0) {
        lines.push(`${key}: []`);
        continue;
      }
      if (typeof value[0] === "object") {
        lines.push(`${key}:`);
        for (const item of value) {
          const entries = Object.entries(item as Record<string, unknown>);
          lines.push(`  - ${entries[0][0]}: ${yamlScalar(entries[0][1])}`);
          for (const [k, v] of entries.slice(1)) {
            lines.push(`    ${k}: ${yamlScalar(v)}`);
          }
        }
      } else {
        lines.push(`${key}: [${value.map((v) => yamlScalar(v)).join(", ")}]`);
      }
    } else {
      lines.push(`${key}: ${yamlScalar(value)}`);
    }
  }
  return lines.join("\n");
}

function yamlScalar(value: unknown): string {
  if (typeof value === "string") {
    return `"${value.replace(/"/g, '\\"')}"`;
  }
  return String(value);
}

export function writeProjectFile(data: ProjectFrontmatter, content: string) {
  ensureDir(PROJECTS_DIR);
  const yaml = frontmatterToYaml(data as unknown as Record<string, unknown>);
  const file = `---\n${yaml}\n---\n\n${content.trim()}\n`;
  fs.writeFileSync(path.join(PROJECTS_DIR, `${data.slug}.md`), file, "utf8");
}

export function writeArticleFile(data: ArticleFrontmatter, content: string) {
  ensureDir(ARTICLES_DIR);
  const yaml = frontmatterToYaml(data as unknown as Record<string, unknown>);
  const file = `---\n${yaml}\n---\n\n${content.trim()}\n`;
  fs.writeFileSync(path.join(ARTICLES_DIR, `${data.slug}.md`), file, "utf8");
}

export function deleteProjectFile(slug: string) {
  const file = path.join(PROJECTS_DIR, `${slug}.md`);
  if (fs.existsSync(file)) fs.unlinkSync(file);
}

export function deleteArticleFile(slug: string) {
  const file = path.join(ARTICLES_DIR, `${slug}.md`);
  if (fs.existsSync(file)) fs.unlinkSync(file);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
