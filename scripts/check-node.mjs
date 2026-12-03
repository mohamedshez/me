import { assertSupportedNode } from "../src/lib/node-policy.mjs";
assertSupportedNode();
console.log(`Verified Node.js ${process.versions.node}`);
