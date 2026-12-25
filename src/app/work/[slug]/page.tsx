import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ExternalLink } from "@/components/shared";
import { getProjectDetail } from "@/lib/github";
import { formatDate } from "@/lib/format";
import { shareMetadata } from "@/lib/seo";
import { ProjectGallery } from "@/components/project-gallery";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const detail = await getProjectDetail(slug);
  const app = detail?.app;
  return app ? { title: app.name, description: app.summary, ...shareMetadata(app.name, app.summary, `/work/${app.slug}`) } : { title: "Project unavailable", robots: { index: false, follow: false } };
}
export default async function AppPage({ params }: Props) {
  const { slug } = await params;
  const detail = await getProjectDetail(slug);
  const app = detail?.app;
  if (!app) notFound();
  const repo = detail?.repo;
  return <div className="site-container page-content">
    <Link href="/projects" className="back-link">← All projects</Link>
    <span className="eyebrow">{app.category}</span><h1>{app.name}</h1><p className="lede">{app.summary}</p>
    <div className="actions">{app.url && <ExternalLink className="button primary" href={app.url}>{app.websiteStatus ? "Open website · sign-in required" : app.sourceVisibility === "private" ? "Visit live website" : "Open live demo"}</ExternalLink>}{app.additionalLinks?.map(link => <ExternalLink key={link.url} className="button" href={link.url}>{link.label}</ExternalLink>)}{repo && <ExternalLink className={app.url ? "button" : "button primary"} href={repo.url}>View source on GitHub</ExternalLink>}</div>
    <div className="detail-facts"><div><span>CONTEXT</span><strong>{app.responsibility}</strong></div><div><span>EXPLORE</span><strong>{app.websiteStatus ? "Restricted project · private source" : app.sourceVisibility === "private" ? "Live product · private source" : app.url ? "Live web demo & public source" : "Public source & documentation"}</strong></div><div><span>{repo ? "LAST PUBLIC PUSH" : "SOURCE AVAILABILITY"}</span><strong>{repo ? formatDate(repo.pushedAt) : "Private"}</strong></div></div>
    <ProjectGallery projectKey={app.repository ?? app.slug} />
    {app.caseStudy && <section className="detail-description case-study" aria-labelledby="case-study-title"><h2 id="case-study-title">Case study.</h2><dl><div><dt>The problem</dt><dd>{app.caseStudy.problem}</dd></div><div><dt>My role</dt><dd>{app.caseStudy.role}</dd></div><div><dt>The result</dt><dd>{app.caseStudy.result}</dd></div></dl></section>}
    <div className="detail-description"><h2>What it does.</h2><ul>{app.notes.map(note => <li key={note}>{note}</li>)}</ul></div>
    {app.technologies.length > 0 && <div className="skills-section"><h2>Built with.</h2><div className="tech-tags">{app.technologies.map(tech => <span key={tech}>{tech}</span>)}</div></div>}
    {app.url && app.liveCheckedAt && <p className="link-check-note">Website address checked {formatDate(app.liveCheckedAt)}. External data and services may change.</p>}
    <div className="project-next"><Link className="text-link" href="/projects">Explore more projects →</Link><a className="text-link" href="/#contact">Discuss my work →</a></div>
  </div>;
}
