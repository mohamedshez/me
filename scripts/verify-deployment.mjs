import { readFileSync, appendFileSync } from "node:fs";
import { setTimeout } from "node:timers/promises";
import { assertSupportedNode } from "../src/lib/node-policy.mjs";

const expected = JSON.parse(readFileSync(new URL("../src/generated/build-info.json", import.meta.url), "utf8"));
const url = "https://www.shez.app/api/version";
let live;
for (let attempt = 0; attempt < 18; attempt++) {
  try {
    const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(10000) });
    if (response.ok) {
      const candidate = await response.json();
      if (candidate.commit === expected.commit && candidate.version === expected.version && candidate.tag === expected.tag) {
        assertSupportedNode(candidate.nodeVersion ?? "missing");
        live = candidate;
        break;
      }
    }
  } catch { /* Retry bounded propagation/network failures; never claim an unverified release. */ }
  await setTimeout(5000);
}
if (!live) throw new Error("The custom domain did not serve this release on a patched Node 24 runtime.");
const summary = `Verified live: https://www.shez.app — ${live.version}, Node.js ${live.nodeVersion}, commit ${live.commit}\n`;
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
