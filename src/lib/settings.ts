import { AppwriteException } from "node-appwrite";
import { SETTINGS_COLLECTION_ID, SETTINGS_DOC_ID, getDatabaseId, getDatabases } from "./appwrite";

export type SocialLink = { label: string; url: string };

export type SiteSettings = {
  siteTitle: string;
  tagline: string;
  authorName: string;
  bio: string;
  contactEmail: string;
  socialLinks: SocialLink[];
  seoDescription: string;
  ogImage: string;
  favicon: string;
  showProjects: boolean;
  showBlog: boolean;
  showAbout: boolean;
};

export const DEFAULT_SETTINGS: SiteSettings = {
  siteTitle: "Shivam Hegadi",
  tagline: "an engineering journal",
  authorName: "Shivam Hegadi",
  bio: "",
  contactEmail: "",
  socialLinks: [],
  seoDescription:
    "3D printing, electronics, PCB design, CAD, programming and robotics projects, documented as I build them.",
  ogImage: "",
  favicon: "",
  showProjects: true,
  showBlog: true,
  showAbout: true,
};

function docToSettings(doc: Record<string, any>): SiteSettings {
  return {
    siteTitle: doc.siteTitle || DEFAULT_SETTINGS.siteTitle,
    tagline: doc.tagline || DEFAULT_SETTINGS.tagline,
    authorName: doc.authorName || DEFAULT_SETTINGS.authorName,
    bio: doc.bio || "",
    contactEmail: doc.contactEmail || "",
    socialLinks: doc.socialLinksJson ? JSON.parse(doc.socialLinksJson) : [],
    seoDescription: doc.seoDescription || DEFAULT_SETTINGS.seoDescription,
    ogImage: doc.ogImage || "",
    favicon: doc.favicon || "",
    showProjects: doc.showProjects ?? true,
    showBlog: doc.showBlog ?? true,
    showAbout: doc.showAbout ?? true,
  };
}

// Throws on any failure except "not created yet".
export async function readSettings(): Promise<SiteSettings> {
  try {
    const databases = getDatabases();
    const doc = await databases.getDocument(
      getDatabaseId(),
      SETTINGS_COLLECTION_ID,
      SETTINGS_DOC_ID
    );
    return docToSettings(doc);
  } catch (err) {
    if (err instanceof AppwriteException && err.code === 404) {
      return DEFAULT_SETTINGS;
    }
    throw err;
  }
}

export async function getSettings(): Promise<SiteSettings> {
  try {
    return await readSettings();
  } catch (err) {
    // Env vars not configured yet (e.g. first run before Appwrite setup) — fail soft
    // on read so the rest of the site still renders with sane defaults.
    console.error("Failed to load site settings, using defaults:", err);
    return DEFAULT_SETTINGS;
  }
}

export async function updateSettings(partial: Partial<SiteSettings>): Promise<SiteSettings> {
  const current = await readSettings();
  const defined = Object.fromEntries(
    Object.entries(partial).filter(([, value]) => value !== undefined)
  );
  const next: SiteSettings = { ...current, ...defined };
  const payload = {
    siteTitle: next.siteTitle,
    tagline: next.tagline,
    authorName: next.authorName,
    bio: next.bio,
    contactEmail: next.contactEmail,
    socialLinksJson: JSON.stringify(next.socialLinks || []),
    seoDescription: next.seoDescription,
    ogImage: next.ogImage,
    favicon: next.favicon,
    showProjects: next.showProjects,
    showBlog: next.showBlog,
    showAbout: next.showAbout,
  };

  const databases = getDatabases();
  try {
    await databases.updateDocument(
      getDatabaseId(),
      SETTINGS_COLLECTION_ID,
      SETTINGS_DOC_ID,
      payload
    );
  } catch (err) {
    if (err instanceof AppwriteException && err.code === 404) {
      await databases.createDocument(
        getDatabaseId(),
        SETTINGS_COLLECTION_ID,
        SETTINGS_DOC_ID,
        payload
      );
    } else {
      throw err;
    }
  }
  return next;
}
