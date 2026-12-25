import type { Metadata } from "next";
import { person } from "@/content/portfolio";

export const siteUrl = process.env.SITE_URL || "https://www.shez.app";
const siteName = "Mohamed Shez";
const shareImage = { url: "/images/share-card.png", width: 1200, height: 630, alt: "Mohamed Shez, Senior Full-Stack Engineer. Applications, public projects, and the engineering behind them." };

// Next.js replaces a parent's openGraph object instead of merging it, so every page builds the full set here.
export function shareMetadata(title: string, description: string, path: string): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  return {
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_GB", siteName, title, description, url: path, images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}

// Public profile facts only. The contact email stays out of machine-readable data.
export function profileJsonLd() {
  const personId = `${siteUrl}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: siteName, inLanguage: "en-GB", publisher: { "@id": personId } },
      { "@type": "Person", "@id": personId, name: person.name, jobTitle: person.role, url: siteUrl, image: `${siteUrl}/images/mohamed-shez.jpg`, knowsAbout: person.technologies, sameAs: [person.github, person.linkedin, person.stackoverflow, person.youtube] },
    ],
  };
}

// Escaping "<" stops any value from closing the script element early.
export const serializeJsonLd = (value: unknown) => JSON.stringify(value).replaceAll("<", "\\u003c");
