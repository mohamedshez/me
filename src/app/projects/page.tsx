import { getPublicPortfolio } from "@/lib/github";
import { buildDirectory } from "@/lib/directory";
import type { Metadata } from "next";
import { ProjectDirectory } from "@/components/project-directory";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Projects", description: "Explore Mohamed Shez’s live applications and automatically updated public project directory.", alternates: { canonical: "/projects" } };
export default async function ProjectsPage() {
  const feed = await getPublicPortfolio();
  const entries = buildDirectory(feed.repositories, feed.applications, new Date());
  return <div className="site-container page-content"><span className="eyebrow">THE COMPLETE INDEX</span><h1>Projects & experiments.</h1><p className="lede">Explore public work by technology, recent activity, or live demo. Forks and archived experiments are labelled separately.</p><ProjectDirectory entries={entries} status={feed.status} fetchedAt={feed.fetchedAt} /></div>;
}
