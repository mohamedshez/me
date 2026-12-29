import test from "node:test";
import assert from "node:assert/strict";
import { createFreshFeedReader, DIRECT_FETCH_REUSE_MS } from "../src/lib/fresh-feed";
import type { ProjectFeed } from "../src/lib/types";

const start = Date.parse("2026-12-29T12:00:00Z");
const feed = (time: number): ProjectFeed => ({ repositories: [], fetchedAt: new Date(time).toISOString(), status: "available" });
const expired = feed(start - 25 * 60 * 60 * 1000);

test("a fresh cached list is used without asking GitHub again", async () => {
  const cached = feed(start - 1000);
  const read = createFreshFeedReader(async () => cached, async () => assert.fail("GitHub was asked"), () => start);
  assert.equal(await read(), cached);
});
test("an expired cached list is replaced for the same visit, with one shared request", async () => {
  let calls = 0;
  const read = createFreshFeedReader(async () => expired, async () => { calls++; return feed(start); }, () => start);
  const results = await Promise.all([read(), read(), read()]);
  assert.equal(calls, 1);
  for (const result of results) assert.equal(result.fetchedAt, feed(start).fetchedAt);
});
test("an expired list is never shown when GitHub fails, and GitHub is asked again after a minute", async () => {
  let time = start, calls = 0;
  const read = createFreshFeedReader(async () => expired, async () => { if (++calls === 1) throw new Error("GitHub unavailable"); return feed(time); }, () => time);
  await assert.rejects(read(), /GitHub unavailable/);
  await assert.rejects(read(), /GitHub unavailable/);
  assert.equal(calls, 1);
  time += DIRECT_FETCH_REUSE_MS;
  assert.equal((await read()).fetchedAt, feed(time).fetchedAt);
  assert.equal(calls, 2);
});
