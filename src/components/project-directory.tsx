"use client";
import Link from "next/link";
import { useMemo, useState, useRef } from "react";
import {
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
  Search,
  ArrowUpRight,
  ArrowRight,
  GitFork,
  Sparkles,
} from "lucide-react";
import { formatDate } from "@/lib/format";
import { FeedStatus } from "./project-feed";
import {
  sortDirectory,
  formatSize,
  type DirectorySort,
  type SortColumn,
  filterDirectory,
  directoryPage,
  type DirectoryEntry,
  type DirectoryFilter,
} from "@/lib/directory";
import type { ProjectFeed } from "@/lib/types";

const FILTERS = [
  ["all", "All projects"],
  ["live", "Live websites"],
  ["recent", "Updated in 60 days"],
  ["source", "Public source"],
  ["private", "Private projects"],
  ["forks", "Forks"],
  ["archived", "Archived"],
] as const;
const columns = {
  name: "Project",
  createdAt: "Created",
  pushedAt: "Last updated",
  sizeKB: "Repo size",
} as const;
const keys = Object.keys(columns) as SortColumn[];

export function ProjectDirectory({
  entries,
  status,
  fetchedAt,
}: {
  entries: DirectoryEntry[];
  status: ProjectFeed["status"];
  fetchedAt: string | null;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<DirectoryFilter>("all");
  const [page, setPage] = useState(1);

  const [sort, setSort] = useState<DirectorySort>({ column: "pushedAt", descending: true });
  const top = useRef<HTMLDivElement>(null);
  const ordered = useMemo(() => sortDirectory(entries, sort), [entries, sort]);
  const filtered = useMemo(() => filterDirectory(ordered, filter, query), [ordered, filter, query]);
  const { pages, currentPage, offset, visible } = directoryPage(filtered, page);
  function changeSort(column: SortColumn) {
    setSort({ column, descending: column === sort.column ? !sort.descending : column !== "name" });
    setPage(1);
  }
  function changePage(next: number) {
    setPage(next);
    top.current?.focus({ preventScroll: true });
    top.current?.scrollIntoView({ block: "start" });
  }
  const direction = sort.descending ? "descending" : "ascending";
  const Arrow = sort.descending ? ArrowDown : ArrowUp;
  return (
    <>
      <div className="directory-controls">
        <label className="search-field">
          <Search size={20} />
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            placeholder="Find a project, technology, or idea…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </label>
        <div className="filters" aria-label="Project filters">
          {FILTERS.map(([value, label]) => (
            <button
              key={value}
              aria-pressed={filter === value}
              onClick={() => {
                setFilter(value);
                setPage(1);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div ref={top} tabIndex={-1} className="directory-summary scroll-mt-24">
        <span aria-live="polite">
          {filtered.length > 0 && (
            <>
              {offset + 1}–{offset + visible.length} of{" "}
            </>
          )}
          {filtered.length} {filtered.length === 1 ? "project" : "projects"} · {columns[sort.column]}{" "}
          {direction}
        </span>
        <FeedStatus status={status} fetchedAt={fetchedAt} />
      </div>
      {visible.length > 0 && (
        <>
          <p className="my-3 text-sm text-muted" id="directory-note">
            Last updated is the latest GitHub push. A dash means private or unavailable.
          </p>
          <div className="flex flex-wrap items-center gap-3 lg:hidden">
            <label htmlFor="project-sort">Sort by</label>
            <select
              className="min-h-11 max-w-full border border-line bg-surface px-2"
              id="project-sort"
              value={sort.column}
              onChange={(e) => changeSort(e.target.value as SortColumn)}
            >
              {keys.map((key) => (
                <option key={key} value={key}>
                  {columns[key]}
                </option>
              ))}
            </select>
            <button
              className="flex min-h-11 min-w-11 items-center justify-center border border-line"
              aria-label="Reverse sort order"
              onClick={() => changeSort(sort.column)}
            >
              <Arrow size={18} />
            </button>
          </div>
          <table
            className="project-table w-full text-left"
            aria-label="Projects"
            aria-describedby="directory-note"
          >
            <thead className="max-lg:hidden">
              <tr>
                <th scope="col" className="w-10">
                  #
                </th>
                {keys.map((key) => {
                  const active = key === sort.column;
                  const Icon = active ? Arrow : ArrowUpDown;
                  return (
                    <th
                      scope="col"
                      key={key}
                      aria-sort={active ? direction : undefined}
                      className={key === "name" ? "" : "w-[14%]"}
                    >
                      <button
                        className="flex min-h-12 max-w-full items-center gap-1 hover:underline"
                        onClick={() => changeSort(key)}
                      >
                        {columns[key]}
                        <Icon aria-hidden="true" size={16} />
                      </button>
                    </th>
                  );
                })}
                <th scope="col" className="w-[14%] text-right">
                  Links
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((entry, index) => (
                <tr
                  key={entry.id}
                  className={`directory-row${entry.confidential ? " confidential-project" : ""}`}
                >
                  <td className="directory-number">{String(offset + index + 1).padStart(2, "0")}</td>
                  <td className="max-lg:col-span-3 lg:pr-5">
                    <div className="directory-content">
                      <div className="directory-title">
                        <h2>{entry.href ? <Link href={entry.href}>{entry.name}</Link> : entry.name}</h2>
                        {entry.isNew && (
                          <span className="badge new-badge">
                            <Sparkles size={12} aria-hidden="true" />
                            New
                          </span>
                        )}
                        {entry.fork && (
                          <span className="badge">
                            <GitFork size={12} />
                            Fork
                          </span>
                        )}
                        {entry.archived && <span className="badge">Archived</span>}
                        {entry.privateSource && !entry.confidential && (
                          <span className="badge">Private source</span>
                        )}
                        {entry.websiteStatus && <span className="badge">Not verified live</span>}
                        {entry.live && <span className="badge live-badge">Live website</span>}
                      </div>
                      {entry.description && <p>{entry.description}</p>}
                      {entry.confidential && <p>Private · Confidential</p>}
                      <div className="directory-meta">
                        {entry.technologies.slice(0, 5).map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    </div>
                  </td>
                  {(["createdAt", "pushedAt"] as const).map((key) => (
                    <td key={key} className="project-stat">
                      <span className="block text-muted lg:hidden">{columns[key]}</span>
                      {entry[key] ? <time dateTime={entry[key]}>{formatDate(entry[key])}</time> : "—"}
                    </td>
                  ))}
                  <td className="project-stat">
                    <span className="block text-muted lg:hidden">Repo size</span>
                    {entry.sizeKB === null ? "—" : formatSize(entry.sizeKB)}
                  </td>
                  <td className="max-lg:col-span-4">
                    <div className="directory-links">
                      {entry.href && (
                        <Link href={entry.href} aria-label={`Details for ${entry.name}`}>
                          Details <ArrowRight size={15} />
                        </Link>
                      )}
                      {entry.website && (
                        <a href={entry.website} target="_blank" rel="noopener noreferrer">
                          {entry.websiteStatus
                            ? "Production CMS"
                            : entry.privateSource
                              ? "Visit website"
                              : entry.live
                                ? "Open demo"
                                : "Website"}{" "}
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                      {entry.additionalLinks?.map((link) => (
                        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                          {link.label} <ArrowUpRight size={15} />
                        </a>
                      ))}
                      {entry.source && (
                        <a href={entry.source} target="_blank" rel="noopener noreferrer">
                          GitHub <ArrowUpRight size={15} />
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      {pages > 1 && (
        <nav
          aria-label="Project pages"
          className="mt-7 flex flex-wrap items-center justify-between gap-4 font-code text-sm"
        >
          <button
            className="button disabled:cursor-not-allowed disabled:opacity-40"
            disabled={currentPage === 1}
            onClick={() => changePage(currentPage - 1)}
          >
            Previous
          </button>
          <div className="flex flex-wrap gap-1">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                className="min-h-11 min-w-11 border border-line aria-current:bg-ink aria-current:text-paper"
                aria-label={`Go to page ${i + 1}`}
                aria-current={i + 1 === currentPage ? "page" : undefined}
                onClick={() => changePage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <span className="sr-only" role="status">
            Page {currentPage} of {pages}
          </span>
          <button
            className="button disabled:cursor-not-allowed disabled:opacity-40"
            disabled={currentPage === pages}
            onClick={() => changePage(currentPage + 1)}
          >
            Next
          </button>
        </nav>
      )}
      {!filtered.length && (
        <div className="empty-state">
          <h2>No projects match that search.</h2>
          <p>Try another name or show all projects.</p>
          <button
            className="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
              setPage(1);
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
