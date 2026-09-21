import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import {
  ARTICLES_COLLECTION_ID,
  ID,
  PROJECTS_COLLECTION_ID,
  getDatabaseId,
  getDatabases,
  Query,
} from "./appwrite";
import type {
  Article,
  ArticleFrontmatter,
  Project,
  ProjectFile,
  ProjectFrontmatter,
  ProjectLink,
} from "./types";

function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => String(v));
  return [];
}

function projectDocToProject(doc: Record<string, any>): Project {
  return {
    title: doc.title,
    slug: doc.slug,
    summary: doc.summary,
    status: doc.status,
    categories: toStringArray(doc.categories) as Project["categories"],
    tags: toStringArray(doc.tags),
    dateStarted: doc.dateStarted,
    dateUpdated: doc.dateUpdated,
    cover: doc.cover,
    links: doc.linksJson ? (JSON.parse(doc.linksJson) as ProjectLink[]) : [],
    files: doc.filesJson ? (JSON.parse(doc.filesJson) as ProjectFile[]) : [],
    components: toStringArray(doc.components),
    content: doc.content || "",
  };
}

function articleDocToArticle(doc: Record<string, any>): Article {
  return {
    title: doc.title,
    slug: doc.slug,
    date: doc.date,
    category: doc.category,
    tags: toStringArray(doc.tags),
    cover: doc.cover,
    excerpt: doc.excerpt,
    relatedProjects: toStringArray(doc.relatedProjects),
    relatedArticles: toStringArray(doc.relatedArticles),
    content: doc.content || "",
  };
}

export async function getAllProjects(): Promise<Project[]> {
  const databases = getDatabases();
  const res = await databases.listDocuments(getDatabaseId(), PROJECTS_COLLECTION_ID, [
    Query.limit(1000),
  ]);
  const projects = res.documents.map(projectDocToProject);
  return projects.sort(
    (a, b) => new Date(b.dateUpdated).getTime() - new Date(a.dateUpdated).getTime()
  );
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const databases = getDatabases();
  const res = await databases.listDocuments(getDatabaseId(), PROJECTS_COLLECTION_ID, [
    Query.equal("slug", slug),
    Query.limit(1),
  ]);
  if (res.documents.length === 0) return null;
  return projectDocToProject(res.documents[0]);
}

export async function getAllArticles(): Promise<Article[]> {
  const databases = getDatabases();
  const res = await databases.listDocuments(getDatabaseId(), ARTICLES_COLLECTION_ID, [
    Query.limit(1000),
  ]);
  const articles = res.documents.map(articleDocToArticle);
  return articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const databases = getDatabases();
  const res = await databases.listDocuments(getDatabaseId(), ARTICLES_COLLECTION_ID, [
    Query.equal("slug", slug),
    Query.limit(1),
  ]);
  if (res.documents.length === 0) return null;
  return articleDocToArticle(res.documents[0]);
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

async function findDocumentIdBySlug(
  collectionId: string,
  slug: string
): Promise<string | null> {
  const databases = getDatabases();
  const res = await databases.listDocuments(getDatabaseId(), collectionId, [
    Query.equal("slug", slug),
    Query.limit(1),
  ]);
  return res.documents.length > 0 ? res.documents[0].$id : null;
}

export async function saveProject(data: ProjectFrontmatter, content: string): Promise<void> {
  const databases = getDatabases();
  const payload = {
    title: data.title,
    slug: data.slug,
    summary: data.summary,
    status: data.status,
    categories: data.categories,
    tags: data.tags,
    dateStarted: data.dateStarted,
    dateUpdated: data.dateUpdated,
    cover: data.cover,
    linksJson: JSON.stringify(data.links || []),
    filesJson: JSON.stringify(data.files || []),
    components: data.components || [],
    content: content.trim(),
  };

  const existingId = await findDocumentIdBySlug(PROJECTS_COLLECTION_ID, data.slug);
  if (existingId) {
    await databases.updateDocument(getDatabaseId(), PROJECTS_COLLECTION_ID, existingId, payload);
  } else {
    await databases.createDocument(
      getDatabaseId(),
      PROJECTS_COLLECTION_ID,
      ID.unique(),
      payload
    );
  }
}

export async function saveArticle(data: ArticleFrontmatter, content: string): Promise<void> {
  const databases = getDatabases();
  const payload = {
    title: data.title,
    slug: data.slug,
    date: data.date,
    category: data.category,
    tags: data.tags,
    cover: data.cover,
    excerpt: data.excerpt,
    relatedProjects: data.relatedProjects || [],
    relatedArticles: data.relatedArticles || [],
    content: content.trim(),
  };

  const existingId = await findDocumentIdBySlug(ARTICLES_COLLECTION_ID, data.slug);
  if (existingId) {
    await databases.updateDocument(getDatabaseId(), ARTICLES_COLLECTION_ID, existingId, payload);
  } else {
    await databases.createDocument(
      getDatabaseId(),
      ARTICLES_COLLECTION_ID,
      ID.unique(),
      payload
    );
  }
}

export async function deleteProject(slug: string): Promise<void> {
  const databases = getDatabases();
  const existingId = await findDocumentIdBySlug(PROJECTS_COLLECTION_ID, slug);
  if (existingId) {
    await databases.deleteDocument(getDatabaseId(), PROJECTS_COLLECTION_ID, existingId);
  }
}

export async function deleteArticle(slug: string): Promise<void> {
  const databases = getDatabases();
  const existingId = await findDocumentIdBySlug(ARTICLES_COLLECTION_ID, slug);
  if (existingId) {
    await databases.deleteDocument(getDatabaseId(), ARTICLES_COLLECTION_ID, existingId);
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
