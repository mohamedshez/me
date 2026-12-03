import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { person } from "@/content/portfolio";

export function ExternalLink({ href, children, className = "text-link" }: { href: string; children: React.ReactNode; className?: string }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={17} /></a>;
}
export function ContactSection() {
  return <section id="contact" className="contact-section"><div className="site-container"><span className="eyebrow">LET’S CONNECT</span><h2>Good work starts<br />with a conversation<span>.</span></h2><div className="actions"><a className="button primary" href={`mailto:${person.email}`}>Contact Mohamed <ArrowUpRight size={18} /></a><a className="button" href={person.cv} download>Download CV (PDF) <ArrowUpRight size={18} /></a><ExternalLink href={person.linkedin}>LinkedIn</ExternalLink><ExternalLink href={person.stackoverflow}>Stack Overflow</ExternalLink><Link className="text-link" href="/about">More about me <ArrowRight size={16} /></Link></div></div></section>;
}
