import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FeedStatus } from "./project-feed";
import { getProjectFeed } from "@/lib/github";
import { recentRepositories } from "@/lib/repositories";
import { RepositoryCard } from "./project-card";

export async function RecentWork() {
  const feed = await getProjectFeed();
  const recent = recentRepositories(feed.repositories, new Date());
  return <section id="recent-work" className="section recent-section" aria-labelledby="recent-title"><div className="site-container">
    <div className="section-heading"><div><span className="eyebrow">02 / RECENT PUBLIC ACTIVITY</span><h2 id="recent-title">On my workbench.</h2></div><Link className="text-link" href="/projects">All projects <ArrowRight size={17} /></Link></div>
    <div className="feed-heading"><p>Latest public repository pushes. Dates show code activity, not release dates.</p><FeedStatus status={feed.status} fetchedAt={feed.fetchedAt} /></div>
    {recent.length ? <div className="project-grid">{recent.map((repo, i) => <RepositoryCard key={repo.id} repository={repo} index={i} />)}</div> : <div className="empty-state"><h3>{feed.status === "unavailable" ? "Project updates are temporarily unavailable." : "Browse the public project collection."}</h3><p>No recent public activity is available to show here.</p><a className="text-link" href="https://github.com/mohamedshez" target="_blank" rel="noopener noreferrer">Open GitHub ↗</a></div>}
  </div></section>;
}
