import { isFreshFeed } from "./repositories";
import type { ProjectFeed } from "./types";

export const DIRECT_FETCH_REUSE_MS = 60_000;

// Next.js hands out an expired cache entry once while it refreshes in the background.
// Expired data is never shown, so that request loads the list from GitHub itself.
// Requests within the next minute share that attempt, whether it worked or failed.
export function createFreshFeedReader(
  readCache: () => Promise<ProjectFeed>,
  fetchDirect: () => Promise<ProjectFeed>,
  now: () => number = Date.now,
) {
  let attempt: { startedAt: number; feed: Promise<ProjectFeed> } | null = null;
  return async (): Promise<ProjectFeed> => {
    const cached = await readCache();
    if (isFreshFeed(cached.fetchedAt, now())) return cached;
    if (!attempt || now() - attempt.startedAt >= DIRECT_FETCH_REUSE_MS) {
      attempt = { startedAt: now(), feed: fetchDirect() };
    }
    const feed = await attempt.feed;
    if (!isFreshFeed(feed.fetchedAt, now())) throw new Error("Public feed expired");
    return feed;
  };
}
