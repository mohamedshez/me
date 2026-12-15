import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { confidentialProjects } from "../src/content/private-projects";
import manifest from "../src/content/project-gallery.json";

test("reviewed galleries use bounded local images and preserve confidentiality", () => {
  for (const project of confidentialProjects) assert.ok(!Object.hasOwn(manifest, project.name));
  assert.equal(manifest["kash-lv"].length, 2);
  assert.doesNotMatch(JSON.stringify(manifest), /iceni-pip|qa-dashboard|diaceutics|dxrx|admin\.|dev\.kash|chrono-syndicate/i);
  for (const images of Object.values(manifest)) {
    assert.ok(images.length > 0 && images.length <= 2);
    for (const image of images) {
      assert.match(image.src, /^\/projects\/[a-zA-Z0-9./-]+\.(jpg|png)$/);
      assert.ok(!image.src.includes(".."));
      assert.ok(image.alt && image.title && image.kind);
      assert.ok(image.width > 0 && image.height > 0);
      assert.match(image.reviewedAt, /^\d{4}-\d{2}-\d{2}$/);
      const bytes = readFileSync(new URL(`../public${image.src}`, import.meta.url));
      assert.ok(bytes.length > 1000 && bytes.length < 1_000_000);
      assert.ok(bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255])) || bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])));
    }
  }
});
