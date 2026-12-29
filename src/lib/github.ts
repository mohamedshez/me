import "server-only";
import { resolveProjectDetail } from "./project-detail";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import { CACHE_SECONDS, GITHUB_OWNER, normalizeRepositories } from "./repositories";
import { createFreshFeedReader } from "./fresh-feed";
import { indexRepositories } from "./directory";
import { AVATAR_URL, FALLBACK_PORTRAIT, portraitFromResponse } from "./portrait";
import type { Portrait } from "./portrait";
import { applications, approvedPrivateProjects } from "@/content/projects";
import { publicApplications } from "./public-projects";
import { isAllowedProjectName } from "./project-exclusions";
import type { ProjectFeed } from "./types";

export const PROJECT_CACHE_TAG = "public-projects-v5";
export const PORTRAIT_CACHE_TAG = "github-portrait-v1";

// The page and image route reuse the same daily, fixed-origin download.
export async function fetchAvatar() {
  const response = await fetch(AVATAR_URL, {
    headers: { "User-Agent": "shez-personal-portfolio" },
    redirect: "error", signal: AbortSignal.timeout(3000),
    next: { revalidate: CACHE_SECONDS, tags: [PORTRAIT_CACHE_TAG] },
  });
  const type = response.headers.get("content-type")?.split(";")[0];
  if (!response.ok || !type || !["image/jpeg", "image/png", "image/webp"].includes(type)) {
    throw new Error("Avatar unavailable");
  }
  return response;
}

export const getPortrait = cache(async (): Promise<Portrait> => {
  try {
    const portrait = portraitFromResponse(await fetchAvatar());
    if (portrait) return { ...portrait, src: portrait.src.replace(AVATAR_URL, "/portrait?v=4") };
  } catch { /* The bundled portrait works offline. */ }
  return FALLBACK_PORTRAIT;
});

async function fetchRepositories(): Promise<ProjectFeed> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "shez-personal-portfolio",
  };
  // Intentionally unauthenticated: this endpoint may only see public owner repositories.
  const all: unknown[] = [];
  for (let page = 1; page <= 20; page++) {
    const response = await fetch(`https://api.github.com/users/${GITHUB_OWNER}/repos?type=owner&sort=pushed&direction=desc&per_page=100&page=${page}`, {
      headers, cache: "no-store", signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`Public repository request failed (${response.status})`);
    const data: unknown = await response.json();
    if (!Array.isArray(data)) throw new Error("Invalid public repository response");
    all.push(...data.filter(item => item && typeof item.name === "string" && isAllowedProjectName(item.name)));
    if (data.length < 100) return { repositories: normalizeRepositories(all), fetchedAt: new Date().toISOString(), status: "available" };
  }
  throw new Error("Repository pagination limit exceeded");
}

const loadRepositories = unstable_cache(fetchRepositories, [PROJECT_CACHE_TAG, GITHUB_OWNER], { revalidate: CACHE_SECONDS, tags: [PROJECT_CACHE_TAG] });

const readFreshFeed = createFreshFeedReader(loadRepositories, fetchRepositories);

export const getProjectFeed = cache(async (): Promise<ProjectFeed> => {
  try {
    return await readFreshFeed();
  }
  catch {
    // No stale inventory, static project fallback, or private API fallback.
    return { repositories: [], fetchedAt: null, status: "unavailable" };
  }
});

// One index per server request, shared by metadata and page rendering.
export const getRepositoryIndex = cache(async () => {
  const feed = await getProjectFeed();
  return { status: feed.status, byName: indexRepositories(feed.repositories) };
});

export const getPublicPortfolio = cache(async () => {
  const feed = await getProjectFeed();
  return { ...feed, applications: [...approvedPrivateProjects, ...publicApplications(feed.repositories, applications)], byName: indexRepositories(feed.repositories) };
});

// O(a) module-level index; average O(1) approved-private lookup, no network dependency.
const approvedBySlug = new Map(approvedPrivateProjects.map(app => [app.slug, app]));
export const getProjectDetail = cache((slug: string) => resolveProjectDetail(slug, approvedBySlug, getPublicPortfolio));
