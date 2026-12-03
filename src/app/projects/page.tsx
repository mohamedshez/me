import { getPublicPortfolio } from "@/lib/github";
import { buildDirectory } from "@/lib/directory";
import type { Metadata } from "next";
import { ProjectDirectory } from "@/components/project-directory";
import { confidentialProjects } from "@/content/private-projects";
import { isAllowedProjectName } from "@/lib/project-exclusions";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Projects", description: "Explore Mohamed Shez’s live applications and automatically updated public project directory.", alternates: { canonical: "/projects" } };
export default async function ProjectsPage() {
  const feed = await getPublicPortfolio();
  const entries = buildDirectory(feed.repositories, feed.applications, new Date());
  return <div className="site-container page-content"><span className="eyebrow">THE COMPLETE INDEX</span><h1>Projects & experiments.</h1><p className="lede">Explore live products and public code by technology or recent activity. Selected projects with private source show only approved public summaries. Forks and archived experiments are labelled separately.</p><ProjectDirectory entries={entries} status={feed.status} fetchedAt={feed.fetchedAt} />
    <section className="mt-16 border-t border-line pt-10" aria-labelledby="confidential-title"><span className="eyebrow">PRIVATE WORK</span><h2 id="confidential-title" className="mb-8 text-3xl">Confidential projects.</h2><ul className="grid gap-4 sm:grid-cols-2">{confidentialProjects.filter(project => isAllowedProjectName(project.name)).map(({ name, summary }) => <li key={name} className="confidential-project min-w-0 border border-line bg-surface p-6"><h3 className="break-words font-code text-lg">{name}</h3>{summary && <p className="mt-3 text-sm leading-relaxed text-muted">{summary}</p>}<p className="mt-3 text-sm">Private · Confidential</p></li>)}</ul></section>
  </div>;
}
