import type { AppProject } from "@/lib/types";

// Explicitly approved public summaries, not data from private GitHub repositories.
// Do not add private repository names, URLs, clients, environments, or activity.
export const approvedPrivateProjects: AppProject[] = [{
  slug: "kash-lv", name: "KASH.lv", category: "Web · Latvian marketplace",
  summary: "A live marketplace for Latvia, developed and maintained by me. An ongoing product spanning user-facing design, full-stack development, and production maintenance.",
  url: "https://kash.lv", liveCheckedAt: "2026-12-03", repository: null, sourceVisibility: "private",
  technologies: [], responsibility: "Development & ongoing maintenance",
  notes: ["A public-facing marketplace for Latvia.", "I develop and maintain the product, from the user-facing experience through ongoing improvements.", "The source code is private. Explore the public website for an overview of the product."],
},
// Owner-approved app names, descriptions and custom domains, verified 2026-12-29.
{
  "slug": "foresight",
  "name": "Foresight",
  "category": "Web app · Personal finance",
  "summary": "Predicts where your money is going; data stays on your device.",
  "url": "https://foresight.shez.app",
  "liveCheckedAt": "2026-12-29",
  "repository": null,
  "sourceVisibility": "private",
  "technologies": [],
  "responsibility": "Personal web application",
  "notes": [
    "Explore the public app using its live website link.",
    "Source code and implementation details remain private."
  ]
},
{
  "slug": "citewise",
  "name": "Citewise",
  "category": "Web app · Research",
  "summary": "Answers questions with every claim linked to a source.",
  "url": "https://citewise.shez.app",
  "liveCheckedAt": "2026-12-29",
  "repository": null,
  "sourceVisibility": "private",
  "technologies": [],
  "responsibility": "Personal web application",
  "notes": [
    "Explore the public app using its live website link.",
    "Source code and implementation details remain private."
  ]
},
{
  "slug": "fluentalk",
  "name": "Fluentalk",
  "category": "Web app · Language learning",
  "summary": "Speaking practice with an AI tutor in real-life scenarios.",
  "url": "https://fluentalk.shez.app",
  "liveCheckedAt": "2026-12-29",
  "repository": null,
  "sourceVisibility": "private",
  "technologies": [],
  "responsibility": "Personal web application",
  "notes": [
    "Explore the public app using its live website link.",
    "Source code and implementation details remain private."
  ]
},
{
  "slug": "designmint",
  "name": "DesignMint",
  "category": "Web app · Design",
  "summary": "Describe a logo, post or banner and get editable designs.",
  "url": "https://designmint.shez.app",
  "liveCheckedAt": "2026-12-29",
  "repository": null,
  "sourceVisibility": "private",
  "technologies": [],
  "responsibility": "Personal web application",
  "notes": [
    "Explore the public app using its live website link.",
    "Source code and implementation details remain private."
  ]
},
{
  "slug": "kinkeep",
  "name": "KinKeep",
  "category": "Web app · Family care",
  "summary": "Care for an aging parent remotely: medication reminders, check-ins and video calls.",
  "url": "https://kinkeep.shez.app",
  "liveCheckedAt": "2026-12-29",
  "repository": null,
  "sourceVisibility": "private",
  "technologies": [],
  "responsibility": "Personal web application",
  "notes": [
    "Explore the public app using its live website link.",
    "Source code and implementation details remain private."
  ]
},
{
  "slug": "innerlog",
  "name": "InnerLog",
  "category": "Web app · Journaling",
  "summary": "Private journal that shows your mood patterns over time.",
  "url": "https://innerlog.shez.app",
  "liveCheckedAt": "2026-12-29",
  "repository": null,
  "sourceVisibility": "private",
  "technologies": [],
  "responsibility": "Personal web application",
  "notes": [
    "Explore the public app using its live website link.",
    "Source code and implementation details remain private."
  ]
},
{
  "slug": "pocketplot",
  "name": "PocketPlot",
  "category": "Web app · Interactive stories",
  "summary": "60–90 second vertical dramas with plot choices.",
  "url": "https://pocketplot.shez.app",
  "liveCheckedAt": "2026-12-29",
  "repository": null,
  "sourceVisibility": "private",
  "technologies": [],
  "responsibility": "Personal web application",
  "notes": [
    "Explore the public app using its live website link.",
    "Source code and implementation details remain private."
  ]
},
{
  "slug": "hearthside",
  "name": "Hearthside",
  "category": "Web app · Home",
  "summary": "Smart home controller, room design studio and local marketplace in one.",
  "url": "https://hearthside.shez.app",
  "liveCheckedAt": "2026-12-29",
  "repository": null,
  "sourceVisibility": "private",
  "technologies": [],
  "responsibility": "Personal web application",
  "notes": [
    "Explore the public app using its live website link.",
    "Source code and implementation details remain private."
  ]
},
{
  "slug": "roomloom",
  "name": "Roomloom",
  "category": "Web app · Room planning",
  "summary": "3D room planner with true-size AR furniture preview.",
  "url": "https://roomloom.shez.app",
  "liveCheckedAt": "2026-12-29",
  "repository": null,
  "sourceVisibility": "private",
  "technologies": [],
  "responsibility": "Personal web application",
  "notes": [
    "Explore the public app using its live website link.",
    "Source code and implementation details remain private."
  ]
},
{
  "slug": "kerbside",
  "name": "Kerbside",
  "category": "Web app · Local marketplace",
  "summary": "Neighbourhood marketplace for buying, selling and local services.",
  "url": "https://kerbside.shez.app",
  "liveCheckedAt": "2026-12-29",
  "repository": null,
  "sourceVisibility": "private",
  "technologies": [],
  "responsibility": "Personal web application",
  "notes": [
    "Explore the public app using its live website link.",
    "Source code and implementation details remain private."
  ]
},
{
  slug: "chrono-syndicate", name: "Chrono-Syndicate: Ouroboros", category: "Game · Project website",
  summary: "Concept-stage PC game exploring time travel across multiple eras, with a focus on storytelling, world-building and concept art.",
  url: "https://cso.shez.app", liveCheckedAt: "2026-12-29", repository: null, sourceVisibility: "private",
  technologies: [], responsibility: "Personal game project",
  notes: ["Explore the project website for its public introduction.", "Source code and private project material are not published here."],
},
{
  slug: "kash-cms", name: "KASH CMS", category: "Web · Content management",
  summary: "Content management for KASH.lv. Both environments require sign-in.",
  url: "https://cms.kash.lv", liveCheckedAt: "2026-12-19", websiteStatus: "restricted",
  additionalLinks: [{ label: "Development CMS · sign-in required", url: "https://cms.dev.kash.lv" }],
  repository: null, sourceVisibility: "private", technologies: [], responsibility: "KASH.lv content management",
  notes: ["The production address opens the CMS sign-in page.", "The development address redirects to Vercel sign-in. Neither environment is presented as a public demo.", "Repository links and implementation details remain private."],
},
// Public KASH sites, verified 2026-12-19.
{
  slug: "kash-health", name: "KASH Health", category: "Web app · Health",
  summary: "Meal planning, food ideas and gentle movement for adults over 30.",
  url: "https://health.kash.lv", liveCheckedAt: "2026-12-19", repository: null, sourceVisibility: "private",
  technologies: [], responsibility: "Personal web application",
  notes: ["Plan meals, find recipes and follow beginner-friendly movement programmes.", "General education about food and movement, not medical advice.", "Source code and implementation details remain private."],
},
{
  slug: "kash-support", name: "KASH Support", category: "Web · Customer support",
  summary: "Multilingual customer support chat and a dashboard for handling enquiries.",
  url: "https://support.kash.lv", liveCheckedAt: "2026-12-19", websiteStatus: "restricted", repository: null, sourceVisibility: "private",
  technologies: [], responsibility: "KASH.lv customer support",
  notes: ["Answers customers in English, Latvian and Russian.", "The website link opens the staff sign-in page, so it is not presented as a public demo.", "Source code and implementation details remain private."],
},
{
  slug: "kash-donate", name: "KASH Donate", category: "Web · Donations",
  summary: "The donations page for KASH, showing what each contribution pays for.",
  url: "https://donate.kash.lv", liveCheckedAt: "2026-12-19", repository: null, sourceVisibility: "private",
  technologies: [], responsibility: "KASH.lv donations page",
  notes: ["See what each contribution pays for.", "Contributions are made on Ko-fi; the page takes no payments itself.", "Source code and implementation details remain private."],
},
{
  slug: "kash-status", name: "KASH Status", category: "Web · Service status",
  summary: "Live status, 90-day uptime and incident history for every KASH service.",
  url: "https://status.kash.lv", liveCheckedAt: "2026-12-19", repository: null, sourceVisibility: "private",
  technologies: [], responsibility: "KASH.lv service monitoring",
  notes: ["See at a glance whether each KASH service is working.", "Includes uptime history and past incidents.", "Source code and implementation details remain private."],
}];

// Server-consumed editorial copy. Every record must join the current sanitized public feed.
// Source: public repository metadata and author-reviewed documentation, checked 2026-12-03.
// Never import this catalogue into a Client Component; send only visibility-checked entries.
export const applications: AppProject[] = [
  {
    slug: "deskmood", name: "Deskmood", category: "Desktop app · Personalisation",
    summary: "A free control panel that gives your whole desktop one look: matching wallpaper, small widgets, short sounds and simple rules, on macOS, Windows and Ubuntu.",
    url: "https://deskmood.shez.app", liveCheckedAt: "2026-12-29", repository: "deskmood",
    technologies: ["Electron", "TypeScript", "Next.js", "React", "Tailwind CSS"], responsibility: "Personal desktop application",
    notes: ["Choose from eight built-in looks or make your own. Nothing changes until you ask, and your original wallpaper and appearance can be put back.", "Rules can change the look, hide widgets or mute sounds at set times, on battery, or while an app is running.", "No account and no tracking. It is an early release, and Windows may warn that the installer is unsigned. Downloads and source code are on GitHub."],
  },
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
    summary: "One live map for flights, ships, storms, earthquakes, flood risk and news, built with Next.js and available as an installable web app.",
    url: "https://osint.shez.app", liveCheckedAt: "2026-12-29", repository: "worldosview",
    technologies: ["Next.js", "TypeScript", "MapLibre", "Expo", "PWA"], responsibility: "Personal project with an upstream foundation",
    caseStudy: {
      problem: "Flights, ships, storms, earthquakes, fires, outages, and news are usually spread across separate websites, so it is hard to see what is happening in one place.",
      role: "I adapted OSIRIS, an open-source project by simplifaisoul released under the MIT licence. I gave this version its own identity, a phone layout, an installable web app, privacy-safe defaults, and mobile apps.",
      result: "One live map that brings those sources together. The core feeds work without any API keys, and tests, type checks, a build, and a dependency audit guard each release.",
    },
    notes: ["Earthquakes come from USGS and Portugal's IPMA, and flood risk zones from Copernicus GloFAS and ThinkHazard!", "Works on phones, tablets and desktops. The public source also includes an Expo app for Android, iPhone and iPad, which is not in the app stores yet.", "The public repository credits its upstream foundation. See GitHub for attribution and implementation details."],
  },
  {
    slug: "worldviewos", name: "WorldviewOS", category: "Web · Geospatial interface",
    summary: "An interactive CesiumJS globe that brings flights, satellites, earthquakes, and other geographic overlays into one view.",
    url: "https://worldviewos.shez.app", liveCheckedAt: "2026-12-29", repository: "worldview-ui",
    technologies: ["Next.js", "TypeScript", "CesiumJS"], responsibility: "Personal web application",
    notes: ["A globe-based interface built around CesiumJS.", "Multiple overlays bring different data sources into a shared geographic view.", "The public source shows the implementation and project history. Individual data feeds depend on their providers."],
  },
  {
    slug: "todo", name: "Todo", category: "Web · Productivity",
    summary: "A focused task manager for creating, editing, and completing tasks, with local storage to preserve them between visits.",
    url: "https://todo.shez.app", liveCheckedAt: "2026-12-29", repository: "todo-app-nextjs",
    technologies: ["React", "Next.js", "Material UI"], responsibility: "Personal web application",
    notes: ["Create, edit, and delete tasks in a simple interface.", "Local storage keeps tasks in the same browser across page refreshes.", "Built with React, Next.js, and Material UI."],
  },
  {
    slug: "rtfmt", name: "RTFMT", category: "Web · Flood monitoring",
    summary: "River and sea levels in England: pick a monitoring station and see how the water moved in the last 24 hours.",
    url: "https://rtfmt.shez.app", liveCheckedAt: "2026-12-29", repository: "rtfmt",
    technologies: [], responsibility: "Personal web application",
    notes: ["Choose a monitoring station to see its recent water levels.", "Uses open flood-monitoring data from the Environment Agency.", "The public source shows the implementation and project history."],
  },
  {
    slug: "status-apps", name: "Status", category: "Web · Service status",
    summary: "One page showing whether each app behind shez.app is online, with response times and uptime history.",
    url: "https://status.shez.app", liveCheckedAt: "2026-12-29", repository: "status-apps",
    technologies: ["JavaScript", "GitHub Actions", "GitHub Pages"], responsibility: "Personal web application",
    caseStudy: {
      problem: "I run a growing number of small websites, and I wanted one place that answers a simple question: is everything online today?",
      role: "I designed and built the checker, the history, and the page, and chose a once-a-day schedule to keep hosting costs down.",
      result: "A public status page with no server, database, or stored keys behind it. It keeps 90 days of history and tells apart a site that is down from one that simply cannot be checked.",
    },
    notes: ["Checks each public website on a schedule and keeps its recent history.", "A sortable table covers status, response time and uptime.", "A static page with no server to run or pay for."],
  },
  {
    slug: "shez-portfolio", name: "shez.app", category: "Web · Personal portfolio",
    summary: "This portfolio: public projects refreshed daily, accessible project browsing, and tested, versioned production releases.",
    url: "https://www.shez.app", liveCheckedAt: "2026-12-29", repository: "me",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"], responsibility: "Design, development & maintenance",
    caseStudy: {
      problem: "A portfolio goes out of date as soon as the next project ships, and updating it by hand is easy to put off.",
      role: "I design, build, and maintain the whole site, from the interface and accessibility to the tests and the release process.",
      result: "Public project details refresh from GitHub every day without a new deployment. Private work appears only when I have approved the wording, and each release is tested and versioned before it goes live.",
    },
    notes: ["A searchable directory of public personal projects.", "GitHub metadata refreshes daily without creating a deployment.", "Production releases are tested and versioned through GitHub Actions."],
  },
];
