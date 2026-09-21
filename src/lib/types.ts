export type ProjectStatus = "working" | "in progress" | "shelved";

export type ProjectCategory =
  | "3D Printing"
  | "Electronics"
  | "PCB Design"
  | "CAD"
  | "Programming"
  | "Robotics";

export type ProjectLink = {
  label: string;
  url: string;
};

export type ProjectFile = {
  name: string;
  url: string;
  note?: string;
};

export type ProjectFrontmatter = {
  title: string;
  slug: string;
  summary: string;
  status: ProjectStatus;
  categories: ProjectCategory[];
  tags: string[];
  dateStarted: string;
  dateUpdated: string;
  cover: string;
  links: ProjectLink[];
  files: ProjectFile[];
  components?: string[];
};

export type Project = ProjectFrontmatter & {
  content: string;
};

export type ArticleFrontmatter = {
  title: string;
  slug: string;
  date: string;
  category: ProjectCategory | "Notes";
  tags: string[];
  cover: string;
  excerpt: string;
  relatedProjects?: string[];
  relatedArticles?: string[];
};

export type Article = ArticleFrontmatter & {
  content: string;
};
