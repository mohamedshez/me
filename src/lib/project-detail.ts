import type { AppProject, Repository } from "./types";

type PublicPortfolio = { applications: readonly AppProject[]; byName: ReadonlyMap<string, Repository> };

// Approved private copy is independent of the public GitHub feed. Public entries
// still pass through the current visibility/freshness gate before being returned.
export async function resolveProjectDetail(
  slug: string,
  approved: ReadonlyMap<string, AppProject>,
  loadPublic: () => Promise<PublicPortfolio>,
): Promise<{ app: AppProject; repo?: Repository } | null> {
  const privateApp = approved.get(slug);
  if (privateApp?.sourceVisibility === "private" && privateApp.repository === null) return { app: privateApp };
  const feed = await loadPublic();
  const app = feed.applications.find(item => item.slug === slug);
  if (!app) return null;
  return { app, repo: app.repository ? feed.byName.get(app.repository) : undefined };
}
