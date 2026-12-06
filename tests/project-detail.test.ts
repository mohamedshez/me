import test from "node:test";
import assert from "node:assert/strict";
import { resolveProjectDetail } from "../src/lib/project-detail";
import { approvedPrivateProjects, applications } from "../src/content/projects";

test("approved private pages render without contacting GitHub or exposing source", async () => {
  const approved = new Map(approvedPrivateProjects.map(app => [app.slug, app]));
  for (const app of approvedPrivateProjects) {
    const result = await resolveProjectDetail(app.slug, approved, async () => { throw Error("GitHub must not be contacted"); });
    assert.equal(result?.app, app);
    assert.equal(result?.repo, undefined);
  }
});
test("public or withdrawn pages cannot bypass the public visibility gate", async () => {
  let calls=0;
  const app=applications[0];
  const result=await resolveProjectDetail(app.slug, new Map([[app.slug, app]]), async () => {
    calls++; return { applications: [], byName: new Map() };
  });
  assert.equal(calls,1);
  assert.equal(result,null);
});
