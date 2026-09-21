// One-time setup: creates the Appwrite database, collections, attributes and
// indexes this app needs. Safe to re-run — skips anything that already exists.
//
// Requires APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID, APPWRITE_API_KEY,
// APPWRITE_DATABASE_ID in .env.local (see .env.example). The API key needs
// "databases.read" and "databases.write" scopes.
//
// Usage: npm run setup-appwrite

import { config } from "dotenv";
import { Client, Databases, DatabasesIndexType } from "node-appwrite";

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

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function ignoreConflict(promise, label) {
  try {
    await promise;
    console.log(`  created ${label}`);
  } catch (err) {
    if (err.code === 409) {
      console.log(`  already exists: ${label}`);
    } else {
      throw err;
    }
  }
}

async function waitForAttribute(collectionId, key) {
  for (let i = 0; i < 30; i++) {
    const attr = await databases.getAttribute(databaseId, collectionId, key);
    if (attr.status === "available") return;
    if (attr.status === "failed") {
      throw new Error(`Attribute ${collectionId}.${key} failed to create`);
    }
    await sleep(1000);
  }
  throw new Error(`Timed out waiting for attribute ${collectionId}.${key}`);
}

async function createAttribute(collectionId, spec) {
  const { key, type } = spec;
  if (type === "string") {
    await ignoreConflict(
      databases.createStringAttribute(
        databaseId,
        collectionId,
        key,
        spec.size,
        spec.required ?? false,
        spec.default,
        spec.array ?? false
      ),
      `${collectionId}.${key}`
    );
  } else if (type === "boolean") {
    await ignoreConflict(
      databases.createBooleanAttribute(
        databaseId,
        collectionId,
        key,
        spec.required ?? false,
        spec.default
      ),
      `${collectionId}.${key}`
    );
  }
  await waitForAttribute(collectionId, key);
}

async function ensureCollection(collectionId, name, attributeSpecs, indexSpecs) {
  console.log(`Collection: ${collectionId}`);
  await ignoreConflict(
    databases.createCollection(databaseId, collectionId, name, [], false, true),
    collectionId
  );

  for (const spec of attributeSpecs) {
    await createAttribute(collectionId, spec);
  }

  for (const index of indexSpecs) {
    await ignoreConflict(
      databases.createIndex(
        databaseId,
        collectionId,
        index.key,
        index.type,
        index.attributes
      ),
      `${collectionId} index ${index.key}`
    );
  }
}

async function main() {
  console.log(`Database: ${databaseId}`);
  await ignoreConflict(databases.create(databaseId, "Article Website"), databaseId);

  await ensureCollection(
    "projects",
    "Projects",
    [
      { key: "title", type: "string", size: 500, required: true },
      { key: "slug", type: "string", size: 200, required: true },
      { key: "summary", type: "string", size: 2000, default: "" },
      { key: "status", type: "string", size: 50, default: "in progress" },
      { key: "categories", type: "string", size: 50, array: true },
      { key: "tags", type: "string", size: 100, array: true },
      { key: "dateStarted", type: "string", size: 20, default: "" },
      { key: "dateUpdated", type: "string", size: 20, default: "" },
      { key: "cover", type: "string", size: 500, default: "" },
      { key: "linksJson", type: "string", size: 10000, default: "[]" },
      { key: "filesJson", type: "string", size: 10000, default: "[]" },
      { key: "components", type: "string", size: 200, array: true },
      { key: "content", type: "string", size: 1000000, default: "" },
    ],
    [{ key: "slug_unique", type: DatabasesIndexType.Unique, attributes: ["slug"] }]
  );

  await ensureCollection(
    "articles",
    "Articles",
    [
      { key: "title", type: "string", size: 500, required: true },
      { key: "slug", type: "string", size: 200, required: true },
      { key: "date", type: "string", size: 20, default: "" },
      { key: "category", type: "string", size: 50, default: "Notes" },
      { key: "tags", type: "string", size: 100, array: true },
      { key: "cover", type: "string", size: 500, default: "" },
      { key: "excerpt", type: "string", size: 2000, default: "" },
      { key: "relatedProjects", type: "string", size: 200, array: true },
      { key: "relatedArticles", type: "string", size: 200, array: true },
      { key: "content", type: "string", size: 1000000, default: "" },
    ],
    [{ key: "slug_unique", type: DatabasesIndexType.Unique, attributes: ["slug"] }]
  );

  await ensureCollection(
    "settings",
    "Settings",
    [
      { key: "siteTitle", type: "string", size: 200, default: "" },
      { key: "tagline", type: "string", size: 200, default: "" },
      { key: "authorName", type: "string", size: 200, default: "" },
      { key: "bio", type: "string", size: 5000, default: "" },
      { key: "contactEmail", type: "string", size: 200, default: "" },
      { key: "socialLinksJson", type: "string", size: 5000, default: "[]" },
      { key: "seoDescription", type: "string", size: 1000, default: "" },
      { key: "ogImage", type: "string", size: 500, default: "" },
      { key: "favicon", type: "string", size: 500, default: "" },
      { key: "showProjects", type: "boolean", default: true },
      { key: "showBlog", type: "boolean", default: true },
      { key: "showAbout", type: "boolean", default: true },
    ],
    []
  );

  console.log("\nDone. Now run: npm run migrate-content");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
