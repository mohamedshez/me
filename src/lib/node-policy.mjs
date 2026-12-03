// Security baseline: Node's 2026-11-11 security release. Keep within major 24.
// https://nodejs.org/en/blog/release/v24.22.3/
export const MINIMUM_NODE = "24.22.3";

/** O(1) time/space for fixed-size Node version metadata. */
export function assertSupportedNode(version = process.versions.node) {
  const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(version);
  if (!match || Number(match[1]) !== 24 || Number(match[2]) < 22 ||
      (Number(match[2]) === 22 && Number(match[3]) < 3)) {
    throw new Error(`Node.js ${MINIMUM_NODE} or newer within 24.x is required; received ${version}.`);
  }
}
