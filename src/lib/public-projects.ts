import type { AppProject, Repository } from "./types";

// O(n + a) time, O(n) space on the server. Curated copy never grants visibility.
export function publicApplications(repositories: readonly Repository[], applications: readonly AppProject[]): AppProject[] {
  const publicNames = new Set(repositories.filter(repo => !repo.fork && !repo.archived).map(repo => repo.name));
  return applications.filter(app => app.repository !== null && publicNames.has(app.repository));
}
