import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ExternalLink } from "@/components/shared";
import { getPublicPortfolio } from "@/lib/github";
import { formatDate } from "@/lib/format";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const feed = await getPublicPortfolio();
  const app = feed.applications.find(item => item.slug === slug);
  return app ? { title: app.name, description: app.summary, alternates: { canonical: `/work/${app.slug}` } } : { title: "Project unavailable", robots: { index: false, follow: false } };
}
export default async function AppPage({ params }: Props) {
  const { slug } = await params;
  const feed = await getPublicPortfolio();
  const app = feed.applications.find(item => item.slug === slug);
  if (!app) notFound();
  const repo = feed.byName.get(app.repository!)!;
  return <div className="site-container page-content">
    <Link href="/projects" className="back-link">← All public projects</Link>
    <span className="eyebrow">{app.category}</span><h1>{app.name}</h1><p className="lede">{app.summary}</p>
    <div className="actions">{app.url && <ExternalLink className="button primary" href={app.url}>Open live demo</ExternalLink>}<ExternalLink className={app.url ? "button" : "button primary"} href={repo.url}>View source on GitHub</ExternalLink></div>
    <div className="detail-facts"><div><span>CONTEXT</span><strong>{app.responsibility}</strong></div><div><span>EXPLORE</span><strong>{app.url ? "Live web demo & public source" : "Public source & documentation"}</strong></div><div><span>LAST PUBLIC PUSH</span><strong>{formatDate(repo.pushedAt)}</strong></div></div>
    <div className="detail-description"><h2>What it does.</h2><ul>{app.notes.map(note => <li key={note}>{note}</li>)}</ul></div>
    <div className="skills-section"><h2>Built with.</h2><div className="tech-tags">{app.technologies.map(tech => <span key={tech}>{tech}</span>)}</div></div>
    {app.url && <p className="link-check-note">Demo address checked {formatDate(app.liveCheckedAt ?? null)}. External data and services may change.</p>}
    <div className="project-next"><Link className="text-link" href="/projects">Explore more projects →</Link><a className="text-link" href="/#contact">Discuss my work →</a></div>
  </div>;
}
