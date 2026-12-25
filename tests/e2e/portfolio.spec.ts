import { test, expect } from "@playwright/test";
import fs from "node:fs/promises";
import { assertSupportedNode } from "../../src/lib/node-policy.mjs";
import { confidentialProjects } from "../../src/content/private-projects";
import { approvedPrivateProjects } from "../../src/content/projects";

test("portfolio routes render cleanly without excluded content", async ({ page, request }, info) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const route of ["/", "/about", "/projects", "/work/motopack", "/sitemap"]) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    expect(await page.content()).not.toMatch(/diaceutics|dxrx|the diagnostic network/i);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
  const api = await request.get("/api/projects");
  expect(api.status()).toBe(200);
  const data = await api.json();
  expect(data.repositories).toBeInstanceOf(Array);
  expect(JSON.stringify(data)).not.toMatch(/diaceutics|dxrx/i);
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).toContain("https://www.shez.app/work/motopack");
  expect(errors).toEqual([]);
  await page.goto("/");
  const versionResponse = await request.get("/api/version");
  expect(versionResponse.status()).toBe(200);
  const build = await versionResponse.json();
  expect(() => assertSupportedNode(build.nodeVersion)).not.toThrow();
  await expect(page.getByTestId("build-version")).toContainText(build.version);
  if (build.tagUrl) await expect(page.getByTestId("build-version").getByRole("link")).toHaveAttribute("href", build.tagUrl);
  expect(await page.content()).not.toContain('searchText');
  // Homepage stays bounded: four selected projects and three recently updated ones.
  expect(await page.locator('.selected-card').count()).toBeLessThanOrEqual(4);
  expect(await page.locator('.project-grid .project-card:not(.project-card-new)').count()).toBeLessThanOrEqual(3);
  await fs.mkdir("artifacts", { recursive: true });
  await page.screenshot({ path: `artifacts/home-${info.project.name}.png`, fullPage: true });
  if (info.project.name === "mobile") await page.screenshot({ path: "artifacts/home-mobile-viewport.png" });
});

test("navigation, technology search, source-only projects and theme work", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);
  const search = page.getByRole("searchbox", { name: "Search projects" });
  await search.fill("Jetpack Compose");
  await expect(page.locator(".directory-row")).toHaveCount(1);
  await expect(page.getByRole("link", { name: "MotoPack", exact: true })).toBeVisible();
  await expect(page.locator('.directory-row a[href="https://www.shez.app"]')).toHaveCount(0);
  await search.fill("");
  await page.getByRole("button", { name: "Live websites", exact: true }).click();
  await expect(page.locator(".directory-row")).toHaveCount(10);
  await page.getByRole("button", { name: "Updated in 60 days", exact: true }).click();
  await expect(page.getByRole("link", { name: "MotoPack", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "MotoPack", exact: true }).click();
  await expect(page.getByRole("link", { name: "View source on GitHub" })).toHaveAttribute("href", "https://github.com/mohamedshez/MotoPack");
  await expect(page.getByRole("link", { name: "Open live demo" })).toHaveCount(0);
  await page.getByRole("button", { name: "Toggle colour theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator('a[href="https://www.youtube.com/@ShazeAn"]').first()).toBeAttached();
  await expect(page.locator('a[href="https://stackoverflow.com/users/6725458/shaze"]').first()).toBeAttached();
  await page.goto("/projects/this-does-not-exist");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/route leads nowhere|couldn’t load/);
});


test("recruiters can see the portrait, broader skills, live portfolio and download a PDF", async ({ page, request }) => {
  await page.goto("/");
  const portrait = page.getByRole("img", { name: "Portrait of Mohamed Shez" });
  await expect(portrait).toBeVisible();
  await expect.poll(() => portrait.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  const cvLink = page.getByRole("link", { name: "Download CV (PDF)" }).first();
  await expect(cvLink).toBeVisible();
  const downloadEvent = page.waitForEvent("download");
  await cvLink.click();
  const download = await downloadEvent;
  expect(download.suggestedFilename()).toBe("Mohamed-Shez-CV.pdf");
  const cv = await request.get("/cv/Mohamed-Shez-CV.pdf");
  expect(cv.status()).toBe(200);
  expect(cv.headers()["content-type"]).toContain("application/pdf");
  expect((await cv.body()).subarray(0, 5).toString()).toBe("%PDF-");
  await page.goto("/about");
  for (const skill of ["Java", "Python", "C++", "Kotlin", "Spring Boot", "Django", "FastAPI", "Docker", "AWS", "Linux", "CI/CD", "Snowflake"]) {
    await expect(page.locator(".skills-section").getByText(skill, { exact: true })).toBeVisible();
  }
  await page.goto("/projects");
  await page.getByRole("button", { name: "Live websites", exact: true }).click();
  await page.getByRole("searchbox").fill("shez.app");
  await expect(page.locator('.directory-row a[href="/work/shez-portfolio"]').first()).toBeVisible();
  await expect(page.locator('.directory-row a[href="/projects/me"]')).toHaveCount(0);
  await page.goto("/work/shez-portfolio");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("shez.app");
});

test("copyright follows the calendar across New Year without a deployment", async ({ page }) => {
  await page.clock.install({ time: new Date(2030, 11, 31, 23, 59, 50) });
  await page.goto("/");
  const copyright = page.locator("footer").getByText(/© .*shez.app/);
  await expect(copyright).toHaveText("© 2030 shez.app. Crafted by Mohamed Shez, powered by AI.");
  await page.clock.fastForward(20_000);
  await expect(copyright).toHaveText("© 2031 shez.app. Crafted by Mohamed Shez, powered by AI.");
});

test("readable typography reflows at narrow widths and with enlarged text", async ({ page }) => {
  test.setTimeout(90000);
  for (const [width, rootSize] of [[320, 16], [768, 16], [1280, 32], [390, 32]]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/about", "/projects", "/work/motopack", "/sitemap"]) {
      await page.goto(route);
      await page.evaluate(size => { document.documentElement.style.fontSize = `${size}px`; }, rootSize);
      await page.evaluate(() => document.fonts.ready);
      const problems = await page.evaluate(() => {
        const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
        return [...document.body.querySelectorAll<HTMLElement>("*")].flatMap(element => {
          if (!element.checkVisibility() || element.closest(".sr-only, .skip-link, svg")) return [];
          const hasText = [...element.childNodes].some(node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim());
          if (!hasText) return [];
          const size = parseFloat(getComputedStyle(element).fontSize);
          const rect = element.getBoundingClientRect();
          return size < rootSize * .875 - .1 || rect.right > innerWidth + 1 || rect.left < -1
            ? [`${element.className}: ${size}px, left ${rect.left}, right ${rect.right}`] : [];
        });
      });
      expect(problems, `${route}, viewport ${width}, root ${rootSize}`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route} overflow at ${width}/${rootSize}`).toBe(true);
      await expect(page.locator("footer p").first()).toHaveCSS("font-size", `${rootSize}px`);
    }
  }
});


test("removed private project routes disclose no project details", async ({ page, request }) => {
  await page.goto("/work/unlisted-project");
  // Next.js may send 200 after streaming begins; assert its not-found UI and noindex metadata.
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This route leads nowhere.");
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  // A requested URL may occur in the router payload; visible text and outgoing links must not disclose it.
  expect(await page.locator("main").innerText()).not.toMatch(/unlisted-project|private source/i);
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).not.toMatch(/unlisted-project/i);
});


test("approved private-source product has a public summary without repository or admin links", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".selected-card").first()).toContainText("KASH.lv");
  await page.goto("/work/kash-lv");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("KASH.lv");
  await expect(page.getByRole("link", { name: "Visit live website" })).toHaveAttribute("href", "https://kash.lv");
  const main = page.locator("main");
  await expect(main).toContainText("Private");
  await expect(main.locator('a[href*="github.com"], a[href*="admin."], a[href*="dev."]')).toHaveCount(0);
  await expect(main).not.toContainText("LAST PUBLIC PUSH");
});


test("confidential project listings show only approved copy and no links", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Private projects", exact: true }).click();
  const search = page.getByRole("searchbox");
  for (const name of ["iceni-pip", "qa-dashboard"]) {
    await search.fill(name);
    const row = page.locator(".confidential-project");
    await expect(row.getByRole("heading")).toHaveText(name);
    await expect(row).toContainText("Private · Confidential");
    await expect(row.locator("a, button, img, time")).toHaveCount(0);
  }
});

test("all approved projects share the total, search and pagination", async ({ page, request }) => {
  const feed = await (await request.get("/api/projects")).json();
  const privateCount = confidentialProjects.length + approvedPrivateProjects.length;
  const total = feed.repositories.length + privateCount;
  await page.goto("/projects");
  await expect(page.locator(".directory-summary")).toContainText(total + " projects");
  await expect(page.locator(".directory-row")).toHaveCount(Math.min(total, 10));
  if (total > 10) {
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await expect(page.getByRole("navigation", { name: "Project pages" })).toContainText("Page 2");
  }
  const search = page.getByRole("searchbox", { name: "Search projects" });
  await search.fill("Chrono-Syndicate");
  await expect(page.locator(".directory-row")).toHaveCount(1);
  await expect(page.locator(".directory-summary")).toContainText("1 project");
  await expect(page.locator(".directory-row")).toContainText("Concept-stage PC game");
  await expect(page.locator('.directory-row a[href="https://cso.shez.app"]')).toHaveCount(1);
  await expect(page.locator('.directory-row a[href*="github.com"]')).toHaveCount(0);
  await search.fill("");
  await page.getByRole("button", { name: "Private projects", exact: true }).click();
  await expect(page.locator(".directory-summary")).toContainText(`${privateCount} projects`);
  // Every approved private name must be reachable, not merely counted.
  for (const project of confidentialProjects) {
    await search.fill(project.name);
    await expect(page.locator(".directory-row")).toContainText(project.summary);
    await expect(page.locator(".directory-row")).toHaveCount(1);
    await expect(page.locator(".directory-row").getByRole("heading")).toHaveText(project.name);
    await expect(page.locator(".directory-row a, .directory-row img, .directory-row time")).toHaveCount(0);
  }
});

test("project galleries load, reflow and open full-size images", async ({ page, request }, info) => {
  for (const [route, count] of [["/work/kash-lv", 2], ["/work/motopack", 2], ["/projects/todo-app-nextjs", 2], ["/projects/mouse-jiggler", 1]] as const) {
    await page.goto(route);
    const gallery = page.getByTestId("project-gallery");
    await gallery.scrollIntoViewIfNeeded();
    await expect(gallery.getByRole("img")).toHaveCount(count);
    for (const image of await gallery.getByRole("img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(element => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      await expect(image).toHaveAttribute("loading", "lazy");
    }
    for (const link of await gallery.getByRole("link").all()) {
      const href = await link.getAttribute("href");
      expect(href).toMatch(/^\/projects\/.*\.(jpg|png)$/);
      expect((await request.get(href!)).status()).toBe(200);
      await expect(link).toHaveAttribute("target", "_blank");
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.goto("/work/kash-lv");
  await page.getByTestId("project-gallery").scrollIntoViewIfNeeded();
  await page.screenshot({ path: `artifacts/kash-gallery-${info.project.name}.png`, fullPage: true });
  await page.getByTestId("project-gallery").screenshot({ path: `artifacts/kash-gallery-detail-${info.project.name}.png` });
});


test("ten private-source apps have custom-domain links and approved detail pages", async ({ page, request }) => {
  test.setTimeout(90000);
  const apps = approvedPrivateProjects.filter(app => app.url?.endsWith(".shez.app") && app.slug !== "chrono-syndicate");
  await page.goto("/projects");
  await page.getByRole("button", { name: "Live websites", exact: true }).click();
  for (const app of apps) {
    await page.getByRole("searchbox").fill(app.name);
    const row = page.locator(".directory-row").filter({ has: page.getByRole("heading", { name: app.name, exact: true }) });
    await expect(row).toHaveCount(1);
    await expect(row).toContainText(app.summary);
    await expect(row.locator(`a[href="${app.url}"]`)).toBeVisible();
    await expect(row.locator('a[href*="github.com"]')).toHaveCount(0);
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const app of apps) {
    await page.goto(`/work/${app.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(app.name);
    await expect(page.locator("main")).toContainText(app.summary);
    await expect(page.getByRole("link", { name: "Visit live website" })).toHaveAttribute("href", app.url!);
    await expect(page.locator('main a[href*="github.com"], main a[href*="vercel.app"], main a[href*="admin."], main time')).toHaveCount(0);
    expect(sitemap).toContain(`https://www.shez.app/work/${app.slug}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});


test("Chrono has a public website and CMS environments are labelled accurately", async ({ page }) => {
  await page.goto("/work/chrono-syndicate");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Chrono-Syndicate: Ouroboros");
  await expect(page.getByRole("link", { name: "Visit live website" })).toHaveAttribute("href", "https://cso.shez.app");
  await expect(page.locator('main a[href*="github.com"]')).toHaveCount(0);
  await page.goto("/work/kash-cms");
  await expect(page.getByRole("link", { name: "Open website · sign-in required", exact: true })).toHaveAttribute("href", "https://cms.kash.lv");
  await expect(page.getByRole("link", { name: "Development CMS · sign-in required" })).toHaveAttribute("href", "https://cms.dev.kash.lv");
  await expect(page.getByRole("link", { name: "Visit live website" })).toHaveCount(0);
  await expect(page.locator("main")).toContainText("opens the CMS sign-in page");
  await expect(page.locator('main a[href*="github.com"]')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.goto("/projects");
  await page.getByRole("searchbox", { name: "Search projects" }).fill("KASH CMS");
  await expect(page.locator(".directory-row")).toHaveCount(1);
  await expect(page.locator(".directory-row")).toContainText("Sign-in required");
  await expect(page.locator('.directory-row a[href="https://cms.dev.kash.lv"]')).toBeVisible();
  await page.getByRole("button", { name: "Live websites", exact: true }).click();
  await expect(page.locator(".directory-row")).toHaveCount(0);
});

test("directory sorting resets pagination and reverses on desktop and mobile", async ({ page, isMobile }) => {
  await page.goto("/projects");
  const rows = page.locator(".directory-row");
  await page.getByRole("button", { name: "Private projects", exact: true }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(rows.first().locator(".directory-number")).toHaveText("11");
  const header = page.getByRole("button", { name: "Project", exact: true });
  if (isMobile) await page.getByLabel("Sort by", { exact: true }).selectOption("name");
  else await header.click();
  await expect(rows.first().locator(".directory-number")).toHaveText("01");
  const names = () => rows.locator("h2").allTextContents();
  const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
  const first = await names();
  expect(first).toEqual([...first].sort(collator.compare));
  if (isMobile) await page.getByRole("button", { name: "Reverse sort order" }).click();
  else await header.click();
  const reversed = await names();
  expect(reversed).toEqual([...reversed].sort(collator.compare).reverse());
  expect(reversed[0]).not.toBe(first[0]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});


test("shared links and search engines get a preview image, one address and valid profile data", async ({ page, request }) => {
  for (const [route, title] of [["/", "Mohamed Shez - Senior Full-Stack Engineer"], ["/about", "About | Mohamed Shez"], ["/projects", "Projects | Mohamed Shez"], ["/work/osint", "WorldOSView"]]) {
    await page.goto(route);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://www.shez.app${route === "/" ? "" : route}`);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", "https://www.shez.app/images/share-card.png");
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
  }
  await page.goto("/");
  const data = JSON.parse(await page.locator('script[type="application/ld+json"]').innerHTML());
  expect(data["@graph"].map((item: { "@type": string }) => item["@type"])).toEqual(["WebSite", "Person"]);
  for (const [path, type] of [["/images/share-card.png", "image/png"], ["/favicon.ico", "image/x-icon"]]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain(type);
  }
});

test("the content security policy is sent and blocks nothing the site uses", async ({ page }) => {
  const blocked: string[] = [];
  page.on("console", message => { if (/content security policy/i.test(message.text())) blocked.push(message.text()); });
  for (const route of ["/", "/about", "/projects", "/sitemap", "/work/osint", "/work/kash-lv"]) {
    const response = await page.goto(route);
    const policy = response?.headers()["content-security-policy"] ?? "";
    expect(policy).toContain("default-src 'self'");
    expect(policy).toContain("frame-ancestors 'none'");
    expect(policy).not.toContain("unsafe-eval");
    await page.waitForLoadState("networkidle");
  }
  expect(blocked).toEqual([]);
});

test("case studies appear on public projects and stay off private ones", async ({ page }, info) => {
  for (const slug of ["osint", "status-apps", "shez-portfolio"]) {
    await page.goto(`/work/${slug}`);
    const study = page.getByRole("region", { name: "Case study." });
    await expect(study.getByRole("term")).toHaveText(["The problem", "My role", "The result"]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (slug === "osint") await page.screenshot({ path: `artifacts/case-study-${info.project.name}.png`, fullPage: true });
  }
  await page.goto("/work/kash-lv");
  await expect(page.getByRole("region", { name: "Case study." })).toHaveCount(0);
});
