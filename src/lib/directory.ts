import { isNewRepository, isRecentlyUpdated } from "./repositories";
import type { AppProject, Repository } from "./types";

export type DirectoryEntry = {
  id: string;
  name: string;
  description: string;
  href: string | null;
  website: string | null;
  websiteStatus?: "unavailable";
  additionalLinks?: readonly { label: string; url: string }[];
  source: string | null;
  privateSource: boolean;
  confidential: boolean;
  language: string | null;
  recent: boolean;
  technologies: string[];
  fork: boolean;
  archived: boolean;
  createdAt: string | null;
  sizeKB: number | null;
  pushedAt: string | null;
  live: boolean;
  isNew: boolean;
  searchText: string;
};
export type DirectoryFilter = "all" | "live" | "recent" | "source" | "private" | "forks" | "archived";
export const DIRECTORY_PAGE_SIZE = 10;

// Only the requested page allocates a slice, capped at 10 references.
export function directoryPage(entries: readonly DirectoryEntry[], page: number) {
  const pages = Math.max(1, Math.ceil(entries.length / DIRECTORY_PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), pages);
  const offset = (currentPage - 1) * DIRECTORY_PAGE_SIZE;
  return { pages, currentPage, offset, visible: entries.slice(offset, offset + DIRECTORY_PAGE_SIZE) };
}

// O(n) construction, O(n) references; average O(1) exact-name lookups.
export function indexRepositories(repositories: readonly Repository[]): ReadonlyMap<string, Repository> {
  const index = new Map<string, Repository>();
  for (const repository of repositories) index.set(repository.name, repository);
  return index;
}

function searchable(entry: Omit<DirectoryEntry, "searchText">, topics: readonly string[]): DirectoryEntry {
  return { ...entry, searchText: `${entry.name} ${entry.description} ${entry.language ?? ""} ${entry.technologies.join(" ")} ${topics.join(" ")}`.toLowerCase() };
}

// Server transformation: O(n + a + s) time and space, where s is text length.
// Only the searchable directory needs this complete, display-ready payload.
export function buildDirectory(repositories: readonly Repository[], applications: readonly AppProject[], now = new Date()): DirectoryEntry[] {
  const byName = indexRepositories(repositories);
  const linked = new Set<string>();
  const entries: DirectoryEntry[] = [];
  for (const app of applications) {
    const repo = app.repository ? byName.get(app.repository) : undefined;
    const privateSource = app.sourceVisibility === "private" && app.repository === null;
    if (!privateSource && (!repo || repo.fork || repo.archived)) continue;
    if (repo) linked.add(repo.name);
    entries.push(searchable({
      id: `app:${app.slug}`, name: app.name, description: app.summary,
      href: `/work/${app.slug}`, website: app.url, websiteStatus: app.websiteStatus, additionalLinks: app.additionalLinks, source: repo?.url ?? null,
      privateSource, confidential: false, language: repo?.language ?? null, recent: repo ? isRecentlyUpdated(repo, now) : false, technologies: app.technologies, fork: false,
      archived: false, createdAt: repo?.createdAt ?? null, sizeKB: repo?.sizeKB ?? null, pushedAt: repo?.pushedAt ?? null, live: !!app.url && !app.websiteStatus, isNew: repo ? isNewRepository(repo, now) : false,
    }, repo?.topics ?? []));
  }
  for (const repo of repositories) {
    if (linked.has(repo.name)) continue;
    entries.push(searchable({
      id: `repo:${repo.id}`, name: repo.name, description: repo.description || "Explore this project on GitHub.",
      href: `/projects/${repo.name}`, website: repo.homepage, source: repo.url,
      privateSource: false, confidential: false, language: repo.language, recent: isRecentlyUpdated(repo, now), technologies: repo.language ? [repo.language] : [], fork: repo.fork, archived: repo.archived,
      createdAt: repo.createdAt, sizeKB: repo.sizeKB, pushedAt: repo.pushedAt, live: false, isNew: isNewRepository(repo, now),
    }, repo.topics));
  }
  return entries;
}

// Only explicitly approved public copy enters the client directory, never private API records.
// O(k + s) time/space for k entries and s approved text characters.
export function buildConfidentialDirectory(projects: readonly { name: string; summary?: string }[]): DirectoryEntry[] {
  return projects.map(project => searchable({
    id: `confidential:${project.name}`, name: project.name, description: project.summary ?? "",
    href: null, website: null, source: null, privateSource: true, confidential: true,
    language: null, recent: false, technologies: [], fork: false, archived: false,
    createdAt: null, sizeKB: null, pushedAt: null, live: false, isNew: false,
  }, []));
}

// Substring matching requires scanning text. A Map cannot make it O(1).
// Query normalized once; results reuse entries instead of copying objects.
export function filterDirectory(entries: readonly DirectoryEntry[], filter: DirectoryFilter, query: string): readonly DirectoryEntry[] {
  const term = query.trim().toLowerCase();
  if (filter === "all" && !term) return entries;
  return entries.filter(entry => {
    const category = filter === "all" || (filter === "live" && entry.live) ||
      (filter === "recent" && entry.recent) || (filter === "source" && entry.source !== null) || (filter === "private" && entry.privateSource) || (filter === "forks" && entry.fork) ||
      (filter === "archived" && entry.archived);
    return category && (!term || entry.searchText.includes(term));
  });
}

export type SortColumn = "name" | "createdAt" | "pushedAt" | "sizeKB";
export type DirectorySort = { column: SortColumn; descending: boolean };
const names = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

// Sort references once per order change. ISO timestamps are normalized to UTC.
export function sortDirectory(entries: readonly DirectoryEntry[], { column, descending }: DirectorySort) {
  return [...entries].sort((a, b) => {
    const x = a[column], y = b[column];
    if (x === null || y === null) {
      if (x !== y) return x === null ? 1 : -1;
    } else {
      const diff = column === "name" ? names.compare(a.name, b.name) : x < y ? -1 : x > y ? 1 : 0;
      if (diff) return descending ? -diff : diff;
    }
    return names.compare(a.name, b.name) || a.id.localeCompare(b.id, "en");
  });
}

export function formatSize(kb: number) {
  if (kb < 1024) return kb + " KB";
  const gb = kb >= 1024 ** 2;
  return Number((kb / (gb ? 1024 ** 2 : 1024)).toFixed(1)) + (gb ? " GB" : " MB");
}
