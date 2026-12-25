import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { profileJsonLd, serializeJsonLd, shareMetadata } from "../src/lib/seo";
import { applications, approvedPrivateProjects } from "../src/content/projects";

test("every shared page carries its own title, address and the large preview image", () => {
  const meta = shareMetadata("WorldOSView", "A map.", "/work/osint");
  assert.equal(meta.alternates?.canonical, "/work/osint");
  assert.equal(meta.openGraph?.title, "WorldOSView");
  assert.equal((meta.twitter as { card: string }).card, "summary_large_image");
  const png = fs.readFileSync("public/images/share-card.png");
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
});
test("structured data stays valid, escaped and free of the contact email", () => {
  const text = serializeJsonLd(profileJsonLd());
  assert.equal(JSON.parse(text)["@graph"].length, 2);
  assert.doesNotMatch(text, /@gmail|mailto|</);
  assert.doesNotMatch(serializeJsonLd({ name: "</script>" }), /</);
});
test("case studies are complete and describe public-source projects only", () => {
  const studies = applications.filter(app => app.caseStudy);
  assert.deepEqual(studies.map(app => app.slug), ["osint", "status-apps", "shez-portfolio"]);
  for (const { caseStudy } of studies) for (const text of Object.values(caseStudy!)) assert.ok(text.length > 40);
  assert.ok(approvedPrivateProjects.every(app => !app.caseStudy));
  assert.match(studies[0].caseStudy!.role, /OSIRIS/);
});
