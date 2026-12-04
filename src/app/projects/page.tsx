import { getPublicPortfolio } from "@/lib/github";
import { buildDirectory, buildConfidentialDirectory } from "@/lib/directory";
import type { Metadata } from "next";
import { ProjectDirectory } from "@/components/project-directory";
import { confidentialProjects } from "@/content/private-projects";
import { isAllowedProjectName } from "@/lib/project-exclusions";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Projects", description: "Explore Mohamed Shez’s live applications and automatically updated public project directory.", alternates: { canonical: "/projects" } };
export default async function ProjectsPage() {
  const feed = await getPublicPortfolio();
  const entries = [
    ...buildDirectory(feed.repositories, feed.applications, new Date()),
    ...buildConfidentialDirectory(confidentialProjects.filter(project => isAllowedProjectName(project.name))),
  ];
  return <div className="site-container page-content"><span className="eyebrow">THE COMPLETE INDEX</span><h1>Projects & experiments.</h1><p className="lede">Explore public projects, live products and selected private work in one directory. Search by name or technology, or filter by recent activity. Private projects show only approved information. Forks and archived experiments are labelled separately.</p><ProjectDirectory entries={entries} status={feed.status} fetchedAt={feed.fetchedAt} />
  </div>;
}
