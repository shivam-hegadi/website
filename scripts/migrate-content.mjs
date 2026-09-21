// One-time migration: reads existing content/projects/*.md and
// content/articles/*.md files and creates matching documents in Appwrite,
// plus a default settings document if one doesn't exist yet.
//
// Run this once, after `npm run setup-appwrite`, when moving off local
// markdown-file storage (which doesn't persist on serverless hosts like
// Appwrite Sites).
//
// Usage: npm run migrate-content

import fs from "fs";
import path from "path";
import { config } from "dotenv";
import matter from "gray-matter";
import { Client, Databases, ID } from "node-appwrite";

config({ path: ".env.local" });

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    console.error(`Missing ${name} in .env.local. See .env.example.`);
    process.exit(1);
  }
  return value;
}

const endpoint = requireEnv("APPWRITE_ENDPOINT");
const projectId = requireEnv("APPWRITE_PROJECT_ID");
const apiKey = requireEnv("APPWRITE_API_KEY");
const databaseId = requireEnv("APPWRITE_DATABASE_ID");

const client = new Client().setEndpoint(endpoint).setProject(projectId).setKey(apiKey);
const databases = new Databases(client);

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");
const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

function readSlugFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const slug = f.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(dir, f), "utf8");
      const { data, content } = matter(raw);
      return { slug, data, content };
    });
}

async function migrateProjects() {
  const files = readSlugFiles(PROJECTS_DIR);
  console.log(`Migrating ${files.length} project(s)...`);
  for (const { slug, data, content } of files) {
    const payload = {
      title: data.title || "Untitled project",
      slug: data.slug || slug,
      summary: data.summary || "",
      status: data.status || "in progress",
      categories: data.categories || [],
      tags: data.tags || [],
      dateStarted: data.dateStarted || "",
      dateUpdated: data.dateUpdated || "",
      cover: data.cover || "",
      linksJson: JSON.stringify(data.links || []),
      filesJson: JSON.stringify(data.files || []),
      components: data.components || [],
      content: content.trim(),
    };
    try {
      await databases.createDocument(databaseId, "projects", ID.unique(), payload);
      console.log(`  created project: ${slug}`);
    } catch (err) {
      console.error(`  failed project ${slug}:`, err.message);
    }
  }
}

async function migrateArticles() {
  const files = readSlugFiles(ARTICLES_DIR);
  console.log(`Migrating ${files.length} article(s)...`);
  for (const { slug, data, content } of files) {
    const payload = {
      title: data.title || "Untitled article",
      slug: data.slug || slug,
      date: data.date || "",
      category: data.category || "Notes",
      tags: data.tags || [],
      cover: data.cover || "",
      excerpt: data.excerpt || "",
      relatedProjects: data.relatedProjects || [],
      relatedArticles: data.relatedArticles || [],
      content: content.trim(),
    };
    try {
      await databases.createDocument(databaseId, "articles", ID.unique(), payload);
      console.log(`  created article: ${slug}`);
    } catch (err) {
      console.error(`  failed article ${slug}:`, err.message);
    }
  }
}

async function ensureDefaultSettings() {
  try {
    await databases.getDocument(databaseId, "settings", "site");
    console.log("Settings document already exists, leaving as-is.");
  } catch (err) {
    if (err.code !== 404) throw err;
    await databases.createDocument(databaseId, "settings", "site", {
      siteTitle: "Shivam Hegadi, an engineering journal",
      tagline: "an engineering journal",
      authorName: "Shivam Hegadi",
      bio: "",
      contactEmail: "",
      socialLinksJson: "[]",
      seoDescription:
        "3D printing, electronics, PCB design, CAD, programming and robotics projects, documented as I build them.",
      ogImage: "",
      favicon: "",
      showProjects: true,
      showBlog: true,
      showAbout: true,
    });
    console.log("Created default settings document.");
  }
}

async function main() {
  await migrateProjects();
  await migrateArticles();
  await ensureDefaultSettings();
  console.log("\nDone.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
