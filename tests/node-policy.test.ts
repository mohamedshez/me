import test from "node:test";
import assert from "node:assert/strict";
import { assertSupportedNode } from "../src/lib/node-policy.mjs";

test("only patched, stable Node 24 versions can build or serve the application", () => {
  for (const version of ["24.22.3", "v24.22.3", "24.23.0", "24.30.1"]) {
    assert.doesNotThrow(() => assertSupportedNode(version));
  }
  for (const version of ["20.20.0", "22.23.5", "24.0.0", "24.22.1", "24.22.2", "25.0.0", "26.1.0", "24.23.0-rc.1", "invalid"]) {
    assert.throws(() => assertSupportedNode(version), /24\.22\.3/);
  }
});
