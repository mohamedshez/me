import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { PortraitImage } from "@/components/portrait-image";
import { ArrowRight, ArrowUpRight, Github, Code2 } from "lucide-react";
import { person } from "@/content/portfolio";
import { ContactSection, ExternalLink } from "@/components/shared";
import { RecentWork } from "@/components/recent-work";
import { getPortrait, getPublicPortfolio } from "@/lib/github";
import { profileJsonLd, serializeJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { alternates: { canonical: "/" } };
async function Portrait() {
  return <PortraitImage portrait={await getPortrait()} />;
}

async function WorkSections() {
  const feed = await getPublicPortfolio();
  const selected = feed.applications.slice(0, 4);
  const demos = feed.applications.filter(app => app.url && !app.websiteStatus && app.repository !== "me");
  return <>
    <section id="selected-work" className="section site-container" aria-labelledby="selected-title">
      <div className="section-heading"><div><span className="eyebrow">01 / SELECTED WORK</span><h2 id="selected-title">From idea to implementation.</h2></div><Link className="text-link" href="/projects">Browse all projects <ArrowRight size={17} /></Link></div>
      <p className="section-intro">A closer look at my work across mobile, web, and cloud delivery. Open a live demo or explore the implementation on GitHub.</p>
      <div className="selected-grid">{selected.map((app, i) => <article key={app.slug} className={`selected-card ${i === 0 ? "selected-card-lead" : ""}`}>
        <div className="card-topline"><span className="mono">{String(i + 1).padStart(2, "0")} / {app.category}</span><Code2 size={23} /></div>
        <h3><Link href={`/work/${app.slug}`}>{app.name}</Link></h3><p>{app.summary}</p>
        <div className="tech-tags">{app.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
        <div className="selected-card-footer"><span className="badge">{app.sourceVisibility === "private" ? "Live product · private source" : app.url ? "Live web demo" : "Public source · no web demo"}</span><Link className="text-link" href={`/work/${app.slug}`}>View project <ArrowRight size={16} /></Link></div>
      </article>)}</div>
      {!selected.length && <div className="empty-state"><h3>Explore my public work on GitHub.</h3><p>The project feed is temporarily unavailable. Please use my profile to browse the current public repositories.</p><ExternalLink href={person.github}>Open GitHub</ExternalLink></div>}
      {demos.length > 0 && <div className="demo-bar"><div><span className="eyebrow">TRY IT IN YOUR BROWSER</span><p>Live apps · public websites</p></div><div className="actions">{demos.map(app => <ExternalLink key={app.slug} className="button" href={app.url!}>{app.name}</ExternalLink>)}</div></div>}
    </section>
    <RecentWork />
  </>;
}

export default function HomePage() {
  return <>
    <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: serializeJsonLd(profileJsonLd()) }} />
    <section className="hero blueprint-grid"><div className="site-container hero-grid">
      <div className="hero-copy">
        <div className="eyebrow line-label">SENIOR FULL-STACK ENGINEER</div>
        <h1>Mohamed<br /><span>Shez.</span></h1>
        <h2>Thoughtful interfaces.<br />Dependable engineering.</h2>
        <p>{person.introduction}</p>
        <div className="actions"><Link href="/projects" className="button primary">Explore projects <ArrowUpRight size={18} /></Link><a href={person.cv} download className="button">Download CV (PDF) <ArrowUpRight size={18} /></a></div>
        <div className="tech-tags">{["React", "Next.js", "TypeScript", "Java", "Python", "Kotlin"].map(tech => <span key={tech}>{tech}</span>)}</div>
      </div>
      <div className="hero-aside"><div className="drawing">
        <div className="drawing-caption"><span>THE PERSON BEHIND THE CODE</span><span>MS / 01</span></div>
        <div className="portrait-frame"><Suspense fallback={<div className="aspect-square rounded-full bg-line" />}><Portrait /></Suspense></div>
        <div className="nameplate"><div><small>EXPERIENCE</small><strong>13 years in software</strong></div><div><small>FOCUS</small><strong>Web · Mobile · Data</strong></div></div>
      </div><p className="hero-contact"><a href={`mailto:${person.email}`}>Let’s talk about your team <ArrowUpRight size={16} /></a></p></div>
    </div></section>
    <nav className="section-jumps site-container" aria-label="Explore this portfolio"><a href="#selected-work">01 / Selected work <ArrowRight size={16} /></a><a href="#recent-work">02 / Recent activity <ArrowRight size={16} /></a><a href="#contact">03 / Get in touch <ArrowRight size={16} /></a></nav>
    <Suspense fallback={<div className="min-h-screen" role="status">Loading projects…</div>}>
      <WorkSections />
    </Suspense>
    <section className="about-band"><div className="site-container about-band-grid"><div><span className="eyebrow">03 / HOW I WORK</span><h2>The interface is<br />only the beginning.</h2><Link className="text-link" href="/about">Background & skills <ArrowRight size={17} /></Link></div><div className="about-facts"><div><h3>Build for the people using it.</h3><p>Clear navigation, readable interfaces, and interactions that work on small screens.</p></div><div><h3>Connect the whole system.</h3><p>Frontend, APIs, data, testing, and delivery—with maintainability in mind.</p></div><div><h3>Keep improving after launch.</h3><p>Practical iteration, tested changes, and deliberate releases.</p></div></div></div></section>
    <section className="section site-container github-band"><div><span className="eyebrow">SOURCE & SIDE PROJECTS</span><h2>Explore the details.</h2><p>Browse the code, read the project documentation, or find me on YouTube and Stack Overflow.</p><div className="actions"><ExternalLink href={person.youtube}>YouTube / ShazeAn</ExternalLink><ExternalLink href={person.stackoverflow}>Stack Overflow</ExternalLink></div></div><a href={person.github} className="github-profile" target="_blank" rel="noopener noreferrer"><Github size={32} /><span><strong>mohamedshez</strong><small>Public code & project history</small></span><ArrowUpRight size={21} /></a></section>
    <ContactSection />
  </>;
}
