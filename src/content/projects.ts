import type { AppProject } from "@/lib/types";

// Explicitly approved public summaries, not data from private GitHub repositories.
// Do not add private repository names, URLs, clients, environments, or activity.
export const approvedPrivateProjects: AppProject[] = [{
  slug: "kash-lv", name: "KASH.lv", category: "Web · Latvian marketplace",
  summary: "A live marketplace for Latvia, developed and maintained by me. An ongoing product spanning user-facing design, full-stack development, and production maintenance.",
  url: "https://kash.lv", liveCheckedAt: "2026-12-03", repository: null, sourceVisibility: "private",
  technologies: [], responsibility: "Development & ongoing maintenance",
  notes: ["A public-facing marketplace for Latvia.", "I develop and maintain the product, from the user-facing experience through ongoing improvements.", "The source code is private. Explore the public website for an overview of the product."],
}];

// Server-consumed editorial copy. Every record must join the current sanitized public feed.
// Source: public repository metadata and author-reviewed documentation, checked 2026-12-03.
// Never import this catalogue into a Client Component; send only visibility-checked entries.
export const applications: AppProject[] = [
  {
    slug: "motopack", name: "MotoPack", category: "Android · Maps & location",
    summary: "An Android app for motorcycle group rides, bringing rider maps, route planning, weather information, and offline data into one interface.",
    url: null, repository: "MotoPack", technologies: ["Kotlin", "Jetpack Compose", "Firebase", "Room"],
    responsibility: "Personal Android project",
    notes: ["Designed around the practical needs of riders travelling together.", "The public implementation combines Google Maps, Firebase services, and Room for local data.", "Explore the README, screenshots, tests, and roadmap on GitHub. There is no verified browser demo or app-store release linked here."],
  },
  {
    slug: "ai-studio-site", name: "AI Studio site starter", category: "Web · Cloud delivery",
    summary: "A Next.js marketing-site starter with a contact form, separate development and production environments, and versioned delivery to Google Cloud Run.",
    url: null, repository: "ai-studio-site-boilerplate", technologies: ["Next.js", "TypeScript", "Docker", "Cloud Run", "GitHub Actions"],
    responsibility: "Personal starter project",
    notes: ["A reusable starting point for a marketing website editable in Google AI Studio.", "Development requires sign-in; production releases use version tags.", "Contact enquiries route by topic. Configuration and deployment instructions are available in the public source; no hosted demo is linked."],
  },
  {
    slug: "osint", name: "WorldOSView", category: "Web · Open-source intelligence",
    summary: "A responsive, map-first workspace for exploring open-source intelligence, built with Next.js and available as an installable web app.",
    url: "https://osint.shez.app", liveCheckedAt: "2026-12-03", repository: "worldosview",
    technologies: ["Next.js", "TypeScript", "PWA"], responsibility: "Personal project with an upstream foundation",
    notes: ["Map-first interface for exploring open-source intelligence.", "Responsive application with progressive web app support.", "The public repository credits its upstream foundation. See GitHub for attribution and implementation details."],
  },
  {
    slug: "worldviewos", name: "WorldviewOS", category: "Web · Geospatial interface",
    summary: "An interactive CesiumJS globe that brings flights, satellites, earthquakes, and other geographic overlays into one view.",
    url: "https://worldviewos.shez.app", liveCheckedAt: "2026-12-03", repository: "worldview-ui",
    technologies: ["Next.js", "TypeScript", "CesiumJS"], responsibility: "Personal web application",
    notes: ["A globe-based interface built around CesiumJS.", "Multiple overlays bring different data sources into a shared geographic view.", "The public source shows the implementation and project history. Individual data feeds depend on their providers."],
  },
  {
    slug: "todo", name: "Todo", category: "Web · Productivity",
    summary: "A focused task manager for creating, editing, and completing tasks, with local storage to preserve them between visits.",
    url: "https://todo.shez.app", liveCheckedAt: "2026-12-03", repository: "todo-app-nextjs",
    technologies: ["React", "Next.js", "Material UI"], responsibility: "Personal web application",
    notes: ["Create, edit, and delete tasks in a simple interface.", "Local storage keeps tasks in the same browser across page refreshes.", "Built with React, Next.js, and Material UI."],
  },
  {
    slug: "shez-portfolio", name: "shez.app", category: "Web · Personal portfolio",
    summary: "This portfolio: public projects refreshed daily, accessible project browsing, and tested, versioned production releases.",
    url: "https://www.shez.app", liveCheckedAt: "2026-12-03", repository: "me",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"], responsibility: "Design, development & maintenance",
    notes: ["A searchable directory of public personal projects.", "GitHub metadata refreshes daily without creating a deployment.", "Production releases are tested and versioned through GitHub Actions."],
  },
];
