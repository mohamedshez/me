import test from "node:test";
import assert from "node:assert/strict";
import { publicApplications } from "../src/lib/public-projects";
import { applications } from "../src/content/projects";
import { normalizeRepositories, isFreshFeed, isRecentlyUpdated } from "../src/lib/repositories";

const raw = (name: string, extra = {}) => ({ id: 1, name, private: false, visibility: "public", owner: { login: "mohamedshez" }, ...extra });
test("curated summaries are released only after public owner visibility is confirmed", () => {
  const repoName = applications[0].repository!;
  for (const extra of [{ private: true }, { visibility: undefined }, { visibility: "private" }, { topics: ["portfolio-hide"] }, { fork: true }, { archived: true }]) {
    assert.deepEqual(publicApplications(normalizeRepositories([raw(repoName, extra)]), applications), []);
  }
  assert.equal(publicApplications(normalizeRepositories([raw(repoName)]), applications).length, 1);
  assert.deepEqual(publicApplications([], applications), []);
  assert.ok(applications.every(app => app.repository));
});
test("cached public data expires after 24 hours and cannot persist indefinitely on refresh failure", () => {
  const now = Date.parse("2026-12-03T12:00:00Z");
  assert.equal(isFreshFeed("2026-12-02T12:00:01Z", now), true);
  for (const date of [null, "invalid", "2026-12-02T12:00:00Z", "2026-11-01", "2026-12-04"]) assert.equal(isFreshFeed(date, now), false);
});
test("recent activity excludes forks, archives, missing dates, old and future pushes", () => {
  const now = new Date("2026-12-03T12:00:00Z");
  const [recent] = normalizeRepositories([raw("recent", { pushed_at: "2026-12-03T00:00:00Z" })]);
  assert.equal(isRecentlyUpdated(recent, now), true);
  for (const extra of [{ fork: true }, { archived: true }, { pushedAt: null }, { pushedAt: "2026-09-01" }, { pushedAt: "2026-12-04" }]) assert.equal(isRecentlyUpdated({ ...recent, ...extra }, now), false);
});
test("a broken legacy demo stays source-only and the portfolio is not a mobile-app demo", () => {
  const repos = normalizeRepositories([raw("rtfmt", { homepage: "https://shez.netlify.app" }), raw("MotoPack", { id: 2, homepage: "https://www.shez.app" })]);
  assert.ok(repos.every(repo => repo.homepage === null));
  assert.equal(applications.find(app => app.repository === "MotoPack")?.url, null);
});
