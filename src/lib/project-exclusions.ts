import { confidentialProjects } from "../content/private-projects";

// A private listing must never also resolve as a public source record.
const privateNames = new Set(confidentialProjects.map(project => project.name.toLowerCase()));
export function isAllowedProjectName(name: string): boolean {
  return !privateNames.has(name.trim().toLowerCase());
}
