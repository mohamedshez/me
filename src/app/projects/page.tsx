import { Suspense } from "react";
import { getPublicPortfolio } from "@/lib/github";
import { buildDirectory, buildConfidentialDirectory } from "@/lib/directory";
import type { Metadata } from "next";
import { shareMetadata } from "@/lib/seo";
import { ProjectDirectory } from "@/components/project-directory";
import { confidentialProjects } from "@/content/private-projects";
export const dynamic = "force-dynamic";
const description = "Explore Mohamed Shez’s live applications and automatically updated public project directory.";
export const metadata: Metadata = { title: "Projects", description, ...shareMetadata("Projects | Mohamed Shez", description, "/projects") };
async function Directory() {
  const feed = await getPublicPortfolio();
  const entries = [
    ...buildDirectory(feed.repositories, feed.applications, new Date()),
    ...buildConfidentialDirectory(confidentialProjects),
  ];
  return <ProjectDirectory entries={entries} status={feed.status} fetchedAt={feed.fetchedAt} />;
}

export default function ProjectsPage() {
  return <div className="site-container page-content"><span className="eyebrow">THE COMPLETE INDEX</span><h1>Projects & experiments.</h1><p className="lede">Explore public projects, live products and selected private work in one directory. Search by name or technology, or sort by project, date or repository size.</p>
    <Suspense fallback={<div className="min-h-screen pt-10" role="status">Loading projects…</div>}>
      <Directory />
    </Suspense>
  </div>;
}
