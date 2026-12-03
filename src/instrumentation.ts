export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { assertSupportedNode } = await import("./lib/node-policy.mjs");
    assertSupportedNode();
  }
}
