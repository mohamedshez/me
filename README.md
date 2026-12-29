<div align="center">

<img src="src/app/icon.svg" alt="shez.app logo" width="112">

# shez.app

A portfolio drawn like a blueprint, with a project list that updates from GitHub every day. **[Visit www.shez.app](https://www.shez.app)**

![Next.js 16](https://img.shields.io/badge/Next.js-16-5b82d1?style=flat-square&labelColor=14336c&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-5b82d1?style=flat-square&labelColor=14336c&logo=react&logoColor=white)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-5b82d1?style=flat-square&labelColor=14336c&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-5b82d1?style=flat-square&labelColor=14336c&logo=tailwindcss&logoColor=white)
![Node 24](https://img.shields.io/badge/Node-24-5b82d1?style=flat-square&labelColor=14336c&logo=nodedotjs&logoColor=white)

</div>

```text
┌────────────────────────────────────────────────────────────────┐
│  +                                                          +  │
│                                                                │
│        S H E Z . A P P                                         │
│        Personal engineering portfolio                          │
│                                                                │
│  +                                                          +  │
├──────────────────┬──────────────────┬──────────────────────────┤
│ DRAWING          │ MATERIALS        │ SITE                     │
│ Blueprint        │ Next.js 16       │ www.shez.app             │
│                  │ React 19         │                          │
│ REVISED          │ TypeScript       │ SERVICES                 │
│ Daily, from      │ Tailwind CSS 4   │ No database              │
│ GitHub           │ Node.js 24       │ No Python                │
└──────────────────┴──────────────────┴──────────────────────────┘
```

| FIG. 1 | FIG. 2 | FIG. 3 |
| :---: | :---: | :---: |
| <img src="public/projects/previews/kash-home.jpg" alt="KASH.lv homepage" height="210"> | <img src="public/projects/todo/light-mode.png" alt="Todo app in light mode" height="210"> | <img src="public/projects/motopack/route-planner.png" alt="MotoPack route planner" height="210"> |
| [KASH.lv](https://kash.lv) | [Todo](https://todo.shez.app) | [MotoPack](https://www.shez.app/projects/MotoPack) |

## Sheet index

| Sheet | Contents |
| :---: | --- |
| **A** | [Build it](#a--build-it) |
| **B** | [Content and daily GitHub updates](#b--content-and-daily-github-updates) |
| **C** | [Live applications](#c--live-applications) |
| **D** | [Deployment and releases](#d--deployment-and-releases) |
| **E** | [Details](#e--details) |

## A · Build it

You need [Git](https://git-scm.com/downloads) and Node.js 24.22.3 or a newer 24.x. With nvm, `nvm install` picks the version in `.nvmrc`.

```sh
git clone https://github.com/mohamedshez/me.git
cd me
nvm install
npm ci
npm run dev
```

Open <http://localhost:3000>. No settings are needed: the project list reads public GitHub data without a token. The optional settings are in `.env.example`.

**Inspection**

```sh
npm ci --prefix tools/vercel --ignore-scripts # Ubuntu x64 deployment tooling
npm run check
npm run build
npx playwright install chromium
npm run test:e2e
```

**Site notes**

1. *A command rejects your Node version:* run `nvm use`, or install Node.js 24.22.3 or a newer 24.x.
2. *The project list says it is unavailable:* GitHub could not be reached or its hourly limit was used up. Try again later.
3. *Port 3000 is in use:* run `npm run dev -- -p 3001`.

## B · Content and daily GitHub updates

```mermaid
flowchart LR
    G["Public GitHub<br/>repositories"] --> F["Privacy filter<br/>on the server"] --> C["24-hour cache"] --> S["shez.app"]
    H["Hand-written<br/>summaries"] --> S
```

- The complete public repository inventory comes from `api.github.com/users/mohamedshez/repos`, including pagination. New repositories, descriptions, technologies, links, archive status, forks, and push dates update automatically.
- Next.js Data Cache retains the normalized feed for **24 hours**. After it expires, the next request loads a new list from GitHub for that visit and refreshes the cache. This is request-driven daily refresh, not a midnight job; an idle website makes no scheduled GitHub requests.
- A visible tab left open refreshes its server-rendered content once every 24 hours. There is no five-minute polling or refresh-on-focus.
- The homepage highlights the three most recently pushed non-fork, non-archived repositories within the last 180 days, excluding this portfolio repository. Dates are repository push dates, not claims about authorship or contributions.
- Selected public projects receive curated summaries, technologies, and checked demo links. Public-source curated projects must also exist in the current public repository feed; missing, hidden, archived, or forked entries are omitted. KASH.lv is an explicitly approved private-source product summary with a public website link. Chrono-Syndicate: Ouroboros has an owner-approved concept-stage PC game summary and no links. All approved entries share one searchable, paginated directory and total, including a Private projects filter. Other approved private projects appear as names plus “Private · Confidential” only, with no links, details, activity, or detail routes.
- Add the `portfolio-hide` GitHub topic to a public repository to omit it on the next daily refresh.
- An upstream fork is labelled as a fork; its upstream homepage is not promoted as a personally owned live application.
- A public snapshot is usable for up to 24 hours. An expired snapshot is never shown. If GitHub cannot be reached to replace it, the site shows an honest unavailable state and omits public-feed project details, including their curated routes; independently approved private-source summaries do not depend on that feed. Visibility changes can take up to 24 hours to propagate; refresh does not claim instantaneous removal.

### Personal-only content policy

The site describes Mohamed and his own work only. It does not ingest GitHub company, biography, organisation membership, LinkedIn content, employment history, or repository README text. Only owner-matched, explicitly public repository metadata is accepted. A server-side exclusion policy blocks restricted affiliations from names, descriptions, topics, languages, and destination links before rendering or API serialization. Private repositories are never queried or listed automatically.

Keep biographical copy and social links in `src/content/portfolio.ts`, and public project descriptions in `src/content/projects.ts`. Approved names and short summaries for confidential entries remain in `src/content/private-projects.ts`. Chrono-Syndicate has an approved summary and https://cso.shez.app in `approvedPrivateProjects`. The owner also approved the production and development KASH CMS addresses; these are labelled separately from public live demos. KASH.lv, the other public KASH sites and ten live apps have separately approved summaries in `approvedPrivateProjects`; the apps use owner-approved custom subdomains, verified on 2026-12-06; private source links, client details, admin/development URLs, and repository activity remain excluded. Confidential names are excluded from public GitHub imports even if visibility changes. The public CV contains no private project details. Changes merged to `main` are tested by GitHub Actions and accumulate until an explicit production release. No employer biography or affiliations should be added to the portfolio, SEO metadata, or project descriptions.

## C · Live applications

| Application | Live address | Public source |
| --- | --- | --- |
| Chrono-Syndicate (private source) | https://cso.shez.app | Not published |
| KASH CMS (sign-in required) | https://cms.kash.lv | Not published |
| KASH CMS development (sign-in required) | https://cms.dev.kash.lv | Not published |
| KASH.lv (private source) | https://kash.lv | Not published |
| KASH Health (private source) | https://health.kash.lv | Not published |
| KASH Donate (private source) | https://donate.kash.lv | Not published |
| KASH Status (private source) | https://status.kash.lv | Not published |
| KASH Support (sign-in required) | https://support.kash.lv | Not published |
| Foresight (private source) | https://foresight.shez.app | Not published |
| Citewise (private source) | https://citewise.shez.app | Not published |
| Fluentalk (private source) | https://fluentalk.shez.app | Not published |
| DesignMint (private source) | https://designmint.shez.app | Not published |
| KinKeep (private source) | https://kinkeep.shez.app | Not published |
| InnerLog (private source) | https://innerlog.shez.app | Not published |
| PocketPlot (private source) | https://pocketplot.shez.app | Not published |
| Hearthside (private source) | https://hearthside.shez.app | Not published |
| Roomloom (private source) | https://roomloom.shez.app | Not published |
| Kerbside (private source) | https://kerbside.shez.app | Not published |
| Deskmood | https://deskmood.shez.app | https://github.com/mohamedshez/deskmood |
| OSINT | https://osint.shez.app | https://github.com/mohamedshez/worldosview |
| WorldviewOS | https://worldviewos.shez.app | https://github.com/mohamedshez/worldview-ui |
| RTFMT | https://rtfmt.shez.app | https://github.com/mohamedshez/rtfmt |
| Status | https://status.shez.app | https://github.com/mohamedshez/status-apps |
| shez.app | https://www.shez.app | https://github.com/mohamedshez/me |
| Todo | https://todo.shez.app | https://github.com/mohamedshez/todo-app-nextjs |

MotoPack and the AI Studio starter are source-only projects, with no verified browser demo. Repository homepages that point back to the portfolio are not represented as demos.

## D · Deployment and releases

### Deploy on Vercel

1. Use the existing Vercel project named `shez-portfolio` for `mohamedshez/me` in the `shez-apps` team. Do not reuse another application’s project. Select Next.js, repository root, and Node.js 24.x. The workflow verifies the destination project name before building or deploying.
2. In GitHub **Settings → Secrets and variables → Actions**, add three repository secrets:
   - `VERCEL_TOKEN`: a Vercel deployment token scoped to the correct team.
   - `VERCEL_ORG_ID`: the Vercel team ID from the project's settings.
   - `VERCEL_PROJECT_ID`: the dedicated portfolio project's ID.
   Keep tokens in the secrets UI; do not paste them into chat or commit them.
3. Merge the portfolio PR into `main`; this runs checks only. When a larger feature set is ready, open **Actions → Portfolio CI and deployment → Run workflow**, select **main**, enable **Release the accumulated changes to www.shez.app**, and run it once. The production job validates configuration, runs checks, builds once with Vercel, runs browser smoke tests, creates the GitHub build tag, and deploys that exact artifact using `--prebuilt --prod`. Before the secrets are configured, the job stops with a precise setup error.
4. `vercel.json` disables automatic Git deployments so there is one deployment path and production cannot bypass the test gate. Initial import/manual deployments are bootstrap operations; use the workflow for subsequent production releases.
5. Add `www.shez.app` and `shez.app` to the project's domain settings, then apply Vercel's displayed DNS records. The canonical default is `https://www.shez.app`; redirect the apex to `www`, or change `SITE_URL` in the portfolio project if you prefer the apex as canonical. Leave all existing application subdomains with their current projects.
6. The GitHub inventory uses unauthenticated public API requests. No GitHub token, database, or Python backend is needed at runtime.

### Versioning and CI/CD

- Every tested production artifact gets a clean semantic tag such as `v1.0.1`. Before building, CI reads all GitHub tags and selects the next unused patch version, using `package.json` as the minimum version. Older build-suffix tags remain unchanged as historical records.
- The build generates `src/generated/build-info.json`; it is ignored by Git. The footer shows the exact version and links to its tagged source on GitHub. `/api/version` exposes only version, commit, build time, tag URL, and the actual Node runtime version.
- Tags are created **after tests pass and before deployment**, so failed tests never produce a release tag. A deployment failure may leave a valid tested-build tag; the tag alone does not claim the build went live. If a run already created its tag, a retry allocates the next unused patch version. GitHub atomically rejects duplicate tag creation; old tags are never overwritten. A failure before tagging may reuse the unclaimed version.
- `package.json` sets the minimum release version and can request a major/minor/patch bump. CI automatically advances the patch for every subsequent deployment, even for the same commit, without version-bump commit loops. The full commit remains available in `/api/version`, and the footer links to its exact release tag.
- Pull requests that are out of draft run the shortest safe check path: an audit of all website and deployment-tool npm dependencies, including development dependencies, type checks, algorithm/content/version tests, and a production-mode Next.js build. They use a `check` version and cannot create deployment tags or deploy. Browser smoke tests run in the release job against the exact Vercel production artifact. Local `npm run build` uses a `local` version and performs no GitHub writes.
- CI caches npm's lockfile-keyed package data, the Next.js build cache, and the Playwright browser cache. A cache miss remains safe and repeatable; caches only reduce downloads and rebuild work.
- Pushes to `main` run nothing, because the release job repeats every check on the commit it releases. Manual runs default to checks only. Only an explicit release run on `main` can deploy production; small fixes and features accumulate between releases. The official native Vercel CLI for the Ubuntu x64 runner is pinned and integrity-locked separately in `tools/vercel`. The website dependency tree does not include the unused cross-platform JavaScript CLI fallback. The temporary GitHub Actions token gets `contents: write` only in the production job for tag creation.
- Production jobs are serialized. Automatic Git preview and production deployments remain disabled. Daily GitHub feed refresh uses the running application cache and creates **no deployments**.
- A budget guard checks all visible deployments in the Vercel team over the preceding **24 hours**, including failed and preview deployments, before building and immediately before tagging/deploying. It blocks at **99 existing deployments**, allowing at most the 99th through this workflow. API errors, missing credentials, malformed responses, and incomplete pagination stop the release. The token must have team-wide deployment visibility. This is a portfolio safeguard, not an account-wide lock: deployments made concurrently outside this workflow or deleted history cannot be controlled here. Keep routine releases far below this ceiling.
- To roll back, promote a previous known-good deployment in Vercel; its footer retains the matching build tag without rebuilding it.

Vercel preview environments instruct search engines not to index them. The live portfolio includes page metadata, breadcrumbs, `/sitemap`, `/sitemap.xml`, `robots.txt`, light/dark themes, keyboard navigation, a mobile menu, and a searchable project directory.

## E · Details

### Parts list

- `src/app`: page routes, metadata, and the sanitized `/api/projects` endpoint.
- `src/components`: Blueprint interface and interactive project browsing.
- `src/content/portfolio.ts`: approved personal content.
- `src/content/projects.ts`: curated public project details, filtered on the server against the daily inventory.
- `src/lib/github.ts`: server-only paginated GitHub ingestion and daily cache.
- `src/lib/repositories.ts`: privacy boundary, safe links, and metadata normalization.
- `scripts/build-version.mjs`: deterministic CI build identities and local build stamps.
- `.github/workflows/verify.yml`: PR checks and tagged, tested production deployment.
- `tests`: content-policy, algorithm, version, and end-to-end browser checks.

GitHub: https://github.com/mohamedshez · YouTube: https://www.youtube.com/@ShazeAn · Stack Overflow: https://stackoverflow.com/users/6725458/shaze

### Styling and performance

Tailwind CSS 4 runs through the official `@tailwindcss/postcss` plugin. The Blueprint components use Tailwind utilities and `@apply`; theme tokens are defined in `src/app/globals.css` with `@theme inline`. Custom CSS handles the drawing grids and typography details. No runtime Tailwind CDN is used.

The supplied Big O guide is retained in `docs/big-o-agent-guide.md` and required by `AGENTS.md`. See `docs/performance-audit.md` for measured boundaries and honest complexity costs. Repository filtering and normalization stay on the server. Only `/projects` receives the complete derived directory for interactive search, and it renders at most 10 entries per page. The homepage renders at most four selected projects and three recent projects; about/detail routes receive no global repository array.

### Public profile and CV

The homepage portrait follows the owner's public GitHub avatar automatically. The server caches the avatar for 24 hours at a fixed origin and adds its ETag to the image URL, so a changed photo appears within a day without a deployment or a file change; no GitHub profile fields are read. `public/images/mohamed-shez-enhanced.png` is shown only if GitHub is unreachable and no earlier check is cached. Approved CV skills, education, courses, and interests are curated in `src/content/portfolio.ts` rather than automatically ingesting employment profiles. The homepage, About page, and contact section link to `public/cv/Mohamed-Shez-CV.pdf`, a public skills-and-projects CV prepared from the supplied CVs. Professional work history is intentionally omitted from the public edition; recruiters and companies can contact Mohamed directly for a tailored overview of relevant experience. The original CVs are not published: the public edition preserves the personal-only content policy. Update the curated content and public PDF together when skills or education change.

### Node and build security

- `.nvmrc` pins CI and local development to Node.js 24.23.0. The engine range and startup/build checks permit only stable Node 24 releases from the 24.22.3 security baseline onward. Earlier versions and other majors fail closed.
- Official security baseline: https://nodejs.org/en/blog/release/v24.22.3/; pinned release: https://nodejs.org/en/blog/release/v24.23.0/.
- Vercel controls minor/patch runtime updates. The release workflow verifies the dedicated target, aligns its setting to `24.x`, and checks the actual live runtime via `/api/version` after deployment. It cannot pin an exact Vercel-managed patch: https://vercel.com/docs/functions/runtimes/node-js/node-js-versions.
- GitHub checkout, setup-node, cache, and github-script use verified Node-24-native releases pinned by full commit SHA.
- `npm run security:check` audits both complete lockfiles at the low-severity threshold. No development/optional dependency categories are hidden from audit. Native CLI dependencies are vendor-managed and are not inspected by npm’s JavaScript dependency audit.
- The prebuilt workflow runs outside Vercel. A CLI notice about unavailable Vercel system environment variables is expected; GitHub build identity is supplied explicitly. Do not suppress it by pretending the runner is Vercel.
- Private project entries are an owner-approved snapshot, not an automatic import from private repositories. Public repository metadata continues its daily refresh.

### Project screenshots

`src/content/project-gallery.json` contains manually reviewed public screenshots. `ProjectGallery` renders at most two local images after the route passes its current visibility gate. Add a reviewed image under `public/projects/`, its real dimensions, descriptive alt text, source type, and review date to the manifest. Public GitHub metadata continues to refresh daily; screenshots are dated editorial assets and never scraped from private repositories or admin sessions. New projects still appear automatically even before a screenshot is curated.

The gallery covers 18 public repositories plus KASH.lv. KASH and shez.app use signed-out website captures; MotoPack and Todo use their published README images. WorldOSView uses its public documentation because the capture browser lacks WebGL; other repositories use explicitly labelled public source/documentation previews. These previews are not claims of an original UI or authorship of upstream work. Confidential directory entries have no galleries or detail links. Chrono-Syndicate has an approved detail page and website link, but no private imagery or source links.

All captures were reviewed on 2026-12-04. Provenance is recorded in `docs/project-gallery-sources.md`.
