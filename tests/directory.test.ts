import test from "node:test";
import assert from "node:assert/strict";
import { sortDirectory, buildConfidentialDirectory, buildDirectory, filterDirectory, indexRepositories, directoryPage, DIRECTORY_PAGE_SIZE } from "../src/lib/directory";
import { recentRepositories, newRepositories, isNewRepository } from "../src/lib/repositories";
import type { Repository, AppProject } from "../src/lib/types";

const makeRepo = (id: number, extra: Partial<Repository> = {}): Repository => ({
  id, name: `repo-${id}`, description: `Application ${id}`, url: `https://github.com/mohamedshez/repo-${id}`,
  homepage: null, sizeKB: null, language: "TypeScript", topics: ["maps"], pushedAt: "2026-09-01T00:00:00Z", createdAt: "2024-01-01T00:00:00Z",
  stars: 0, fork: false, archived: false, ...extra,
});
const live: AppProject = { slug: "live", name: "Live product", category: "App", summary: "Fallback", url: "https://example.com", repository: "repo-42", technologies: [], responsibility: "Maintainer", notes: [] };

test("large directory joins known apps once, keeps every other repository, and namespaces keys", () => {
  const repositories = Array.from({ length: 600 }, (_, id) => makeRepo(id));
  const privateApp = { ...live, slug: "private", repository: null };
  const entries = buildDirectory(repositories, [live, privateApp]);
  assert.equal(entries.length, 600);
  assert.equal(new Set(entries.map(entry => entry.id)).size, 600);
  assert.equal(entries[0].source, repositories[42].url);
  assert.equal(entries[0].description, live.summary);
  assert.equal(entries.filter(entry => entry.href === "/projects/repo-42").length, 0);
  assert.ok(entries.every(entry => entry.source !== null));
  assert.ok(!entries.some(entry => entry.id === "app:private"));
  const index = indexRepositories(repositories);
  assert.equal(index.get("repo-599"), repositories[599]);
  assert.equal(index.get("missing"), undefined);
  assert.equal(DIRECTORY_PAGE_SIZE, 10);
});

test("search matches app names and repository text, language and topics without mutating entries", () => {
  const entries = buildDirectory([makeRepo(42), makeRepo(1, { fork: true }), makeRepo(2, { archived: true })], [live]);
  assert.equal(filterDirectory(entries, "all", ""), entries);
  assert.equal(filterDirectory(entries, "all", "  TYPESCRIPT  ").length, 3);
  assert.equal(filterDirectory(entries, "all", "maps").length, 3);
  assert.equal(filterDirectory(entries, "all", "Fallback")[0], entries[0]);
  assert.equal(filterDirectory(entries, "live", "Live product").length, 1);
  assert.equal(filterDirectory(entries, "forks", "")[0].name, "repo-1");
  assert.equal(filterDirectory(entries, "archived", "")[0].name, "repo-2");
  assert.equal(filterDirectory(entries, "source", "").length, 3);
  assert.equal(filterDirectory(entries, "all", "unmatched query").length, 0);
  assert.equal(entries.length, 3);
});

test("pagination exposes every project exactly once and clamps the page after a daily inventory change", () => {
  const entries = buildDirectory(Array.from({ length: 601 }, (_, id) => makeRepo(id)), []);
  const visited: string[] = [];
  const { pages } = directoryPage(entries, 1);
  for (let page = 1; page <= pages; page++) {
    const result = directoryPage(entries, page);
    assert.ok(result.visible.length <= 10);
    visited.push(...result.visible.map(entry => entry.id));
  }
  assert.deepEqual(visited, entries.map(entry => entry.id));
  const narrowed = directoryPage(entries.slice(0, 2), pages);
  assert.equal(narrowed.currentPage, 1);
  assert.equal(narrowed.visible.length, 2);
  assert.equal(directoryPage([], 3).visible.length, 0);
});

test("top-three selection handles unsorted input, skips ineligible records and preserves the source", () => {
  const repositories = [
    makeRepo(1, { pushedAt: "2026-09-05T00:00:00Z" }), makeRepo(2, { pushedAt: "2026-09-22T00:00:00Z" }),
    makeRepo(3, { pushedAt: "2026-09-23T00:00:00Z", fork: true }), makeRepo(4, { pushedAt: "2026-09-19T00:00:00Z" }),
    makeRepo(5, { pushedAt: "2026-09-20T00:00:00Z" }), makeRepo(6, { pushedAt: null }),
    makeRepo(7, { pushedAt: "2026-09-24T00:00:00Z", archived: true }), makeRepo(8, { pushedAt: "2020-01-01T00:00:00Z" }),
  ];
  const before = [...repositories];
  assert.deepEqual(recentRepositories(repositories, new Date("2026-09-24")).map(repo => repo.id), [2, 5, 4]);
  assert.deepEqual(repositories, before);
});

test("newly created repositories are highlighted automatically and leave the recent list", () => {
  const now = new Date("2026-11-17");
  const repositories = [
    makeRepo(1, { createdAt: "2026-11-16T00:00:00Z", pushedAt: "2026-11-17T00:00:00Z" }),
    makeRepo(2, { createdAt: "2026-11-13T00:00:00Z", pushedAt: "2026-11-13T00:00:00Z" }),
    makeRepo(3, { createdAt: "2026-11-15T00:00:00Z", fork: true }),
    makeRepo(4, { createdAt: "2026-08-01T00:00:00Z", pushedAt: "2026-11-10T00:00:00Z" }),
    makeRepo(5, { createdAt: "2026-11-01T00:00:00Z", archived: true }),
    makeRepo(6, { name: "me", createdAt: "2026-11-14T00:00:00Z" }),
    makeRepo(7, { createdAt: null, pushedAt: "2026-11-05T00:00:00Z" }),
    makeRepo(8, { createdAt: "2026-02-01T00:00:00Z", pushedAt: "2026-10-01T00:00:00Z" }),
  ];
  const added = newRepositories(repositories, now);
  assert.deepEqual(added.map(repo => repo.id), [1, 2]);
  assert.deepEqual(recentRepositories(repositories, now, new Set(added.map(repo => repo.id))).map(repo => repo.id), [4, 7, 8]);
  assert.equal(isNewRepository(repositories[1], now), true);
  assert.equal(isNewRepository(repositories[3], now), false);
  assert.equal(isNewRepository(repositories[2], now), false);
});

test("the directory marks new repositories for the client", () => {
  const entries = buildDirectory([makeRepo(1, { createdAt: "2026-11-16T00:00:00Z" }), makeRepo(2)], [], new Date("2026-11-17"));
  assert.deepEqual(entries.map(entry => entry.isNew), [true, false]);
});

test("curated projects disappear when public visibility is missing or withdrawn", () => {
  assert.deepEqual(buildDirectory([], [live]), []);
  const entries = buildDirectory([makeRepo(1)], [live, { ...live, repository: null }]);
  assert.equal(entries.length, 1);
  assert.equal(entries[0].name, "repo-1");
  assert.ok(!JSON.stringify(entries).includes("Live product"));
});

test("recent and live filters distinguish code activity from deployed demos", () => {
  const now = new Date("2026-12-03");
  const entries = buildDirectory([makeRepo(42, { pushedAt: "2026-12-02" }), makeRepo(5)], [{ ...live, url: null, technologies: ["Jetpack Compose"] }], now);
  assert.equal(filterDirectory(entries, "recent", "").length, 1);
  assert.equal(filterDirectory(entries, "live", "").length, 0);
  assert.equal(filterDirectory(entries, "all", "Jetpack Compose").length, 1);
});


test("an explicitly approved private-source summary exposes no repository or private activity", () => {
  const entries = buildDirectory([], [{ ...live, repository: null, sourceVisibility: "private" }]);
  assert.equal(entries.length, 1);
  assert.equal(entries[0].source, null);
  assert.equal(entries[0].privateSource, true);
  assert.equal(entries[0].pushedAt, null);
  assert.equal(entries[0].recent, false);
  assert.equal(filterDirectory(entries, "source", "").length, 0);
  assert.equal(filterDirectory(entries, "live", "").length, 1);
});

test("the combined directory counts and searches approved private copy without exporting extra fields", () => {
  const copy = Array.from({ length: 7 }, (_, id) => ({ name: "Private project " + id }));
  const privateEntries = buildConfidentialDirectory([
    { ...copy[0], summary: "Game concept and artwork", secret: "never-export", url: "https://private.invalid" } as { name: string; summary: string },
    ...copy.slice(1),
  ]);
  const entries = [...buildDirectory(Array.from({ length: 22 }, (_, id) => makeRepo(id)), [{ ...live, repository: null, sourceVisibility: "private" }]), ...privateEntries];
  assert.equal(entries.length, 30);
  assert.equal(filterDirectory(entries, "private", "").length, 8);
  assert.equal(filterDirectory(entries, "source", "").length, 22);
  assert.equal(filterDirectory(entries, "all", "artwork")[0].name, "Private project 0");
  assert.equal(directoryPage(entries, 1).visible.length, 10);
  assert.equal(directoryPage(entries, 3).visible.length, 10);
  assert.ok(privateEntries.every(entry => entry.href === null && entry.source === null && entry.website === null && entry.pushedAt === null && !entry.recent));
  assert.ok(!JSON.stringify(privateEntries).includes("never-export"));
  assert.ok(!JSON.stringify(privateEntries).includes("private.invalid"));
});

test("private listings expose only approved summaries and cannot join the public feed", async () => {
  const { confidentialProjects } = await import("../src/content/private-projects");
  const { isAllowedProjectName } = await import("../src/lib/project-exclusions");
  const names = new Set(confidentialProjects.map(project => project.name));
  assert.equal(names.size, confidentialProjects.length);
  for (const project of confidentialProjects) {
    assert.equal(isAllowedProjectName(project.name.toUpperCase()), false);
    assert.doesNotMatch(project.summary, /https?:|github|@/i);
    assert.ok(project.summary.trim());
    assert.deepEqual(Object.keys(project).sort(), ["name", "summary"]);
  }
  const entries = buildConfidentialDirectory(confidentialProjects);
  assert.ok(entries.every(entry => entry.source === null && entry.href === null && entry.website === null && entry.pushedAt === null && !entry.recent));
  assert.equal(filterDirectory(entries, "private", "").length, names.size);
});


test("approved live private apps use custom domains without duplicates or private metadata", async () => {
  const { approvedPrivateProjects } = await import("../src/content/projects");
  const { confidentialProjects } = await import("../src/content/private-projects");
  const { isAllowedProjectName } = await import("../src/lib/project-exclusions");
  const expected = ["foresight", "citewise", "fluentalk", "designmint", "kinkeep", "innerlog", "pocketplot", "hearthside", "roomloom", "kerbside"];
  const apps = approvedPrivateProjects.filter(app => app.url?.endsWith(".shez.app") && app.slug !== "chrono-syndicate");
  assert.deepEqual(apps.map(app => app.slug).sort(), expected.sort());
  const confidentialNames = new Set(confidentialProjects.map(project => project.name.toLowerCase()));
  for (const app of apps) {
    assert.ok(isAllowedProjectName(app.slug));
    assert.equal(app.url, `https://${app.slug}.shez.app`);
    assert.equal(app.repository, null);
    assert.equal(app.sourceVisibility, "private");
    assert.ok(app.summary.length > 0);
    assert.ok(!confidentialNames.has(app.slug));
  }
  const entries = buildDirectory([], apps);
  assert.equal(filterDirectory(entries, "live", "").length, 10);
  assert.equal(filterDirectory(entries, "source", "").length, 0);
  assert.ok(entries.every(entry => entry.source === null && entry.pushedAt === null && !entry.recent));
  assert.ok(!JSON.stringify(entries).includes("github.com"));
});


test("approved Chrono and CMS links keep restricted websites out of live demos", async () => {
  const { approvedPrivateProjects } = await import("../src/content/projects");
  const { confidentialProjects } = await import("../src/content/private-projects");
  const entries = buildDirectory([], approvedPrivateProjects);
  const chrono = entries.find(entry => entry.name === "Chrono-Syndicate: Ouroboros")!;
  assert.equal(chrono.website, "https://cso.shez.app");
  assert.equal(chrono.source, null);
  assert.equal(chrono.live, true);
  const cms = entries.find(entry => entry.name === "KASH CMS")!;
  assert.equal(cms.website, "https://cms.kash.lv");
  assert.equal(cms.websiteStatus, "restricted");
  assert.equal(cms.additionalLinks?.[0].url, "https://cms.dev.kash.lv");
  assert.equal(cms.source, null);
  assert.equal(cms.live, false);
  assert.ok(!filterDirectory(entries, "live", "").includes(cms));
  const support = entries.find(entry => entry.name === "KASH Support")!;
  assert.equal(support.websiteStatus, "restricted");
  assert.equal(support.live, false);
  for (const name of ["KASH Health", "KASH Donate", "KASH Status"]) {
    const app = entries.find(entry => entry.name === name)!;
    assert.equal(app.live, true);
    assert.equal(app.source, null);
  }
  const privateNames = new Set(confidentialProjects.map(project => project.name));
  assert.ok(!privateNames.has("Chrono-Syndicate: Ouroboros"));
  assert.ok(!privateNames.has("strapi-cms-kash"));
  for (const name of ["black-friday-deal-bot", "embassy-slot-booker", "kash-mobile"]) assert.ok(privateNames.has(name));
});

test("sorts dates and numeric sizes across pages with missing metadata always last", () => {
  const entries = [
    ...buildDirectory([makeRepo(42, { sizeKB: 200, createdAt: "2020-01-01", pushedAt: "2026-01-01" }),
      makeRepo(2, { sizeKB: 0 }), makeRepo(10, { sizeKB: 12 })], [live]),
    ...buildConfidentialDirectory([{ name: "Anonymous" }]),
  ];
  const ids = (column: Parameters<typeof sortDirectory>[1]["column"], descending = false) =>
    sortDirectory(entries, { column, descending }).map(entry => entry.name);
  assert.deepEqual(ids("sizeKB"), ["repo-2", "repo-10", live.name, "Anonymous"]);
  assert.deepEqual(ids("sizeKB", true), [live.name, "repo-10", "repo-2", "Anonymous"]);
  assert.equal(ids("createdAt")[0], live.name);
  assert.equal(ids("pushedAt", true)[0], "repo-2");
  assert.equal(ids("pushedAt").at(-1), "Anonymous");
  assert.equal(ids("name")[0], "Anonymous");
  assert.equal(entries[0].name, live.name);
});
