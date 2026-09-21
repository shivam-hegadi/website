import { Client, Databases, ID, Query } from "node-appwrite";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing ${name}. Set APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID, APPWRITE_API_KEY, ` +
        `and APPWRITE_DATABASE_ID in .env.local (see .env.example).`
    );
  }
  return value;
}

let databases: Databases | null = null;

export function getDatabases(): Databases {
  if (databases) return databases;
  const client = new Client()
    .setEndpoint(requireEnv("APPWRITE_ENDPOINT"))
    .setProject(requireEnv("APPWRITE_PROJECT_ID"))
    .setKey(requireEnv("APPWRITE_API_KEY"));
  databases = new Databases(client);
  return databases;
}

export function getDatabaseId(): string {
  return requireEnv("APPWRITE_DATABASE_ID");
}

export const PROJECTS_COLLECTION_ID = "projects";
export const ARTICLES_COLLECTION_ID = "articles";
export const SETTINGS_COLLECTION_ID = "settings";
export const SETTINGS_DOC_ID = "site";

export { ID, Query };
