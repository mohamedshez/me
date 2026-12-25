export type Repository = {
  id: number;
  name: string;
  description: string;
  url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  pushedAt: string | null;
  createdAt: string | null;
  sizeKB: number | null;
  stars: number;
  fork: boolean;
  archived: boolean;
};
export type ProjectFeed = {
  repositories: Repository[];
  fetchedAt: string | null;
  status: "available" | "unavailable";
};
export type AppProject = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  url: string | null;
  liveCheckedAt?: string;
  websiteStatus?: "restricted";
  additionalLinks?: readonly { label: string; url: string }[];
  repository: string | null;
  sourceVisibility?: "private";
  technologies: string[];
  responsibility: string;
  caseStudy?: { problem: string; role: string; result: string };
  notes: string[];
};
