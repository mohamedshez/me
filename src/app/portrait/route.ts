import { readFile } from "node:fs/promises";
import { fetchAvatar } from "@/lib/github";
import { FALLBACK_PORTRAIT } from "@/lib/portrait";
import { CACHE_SECONDS } from "@/lib/repositories";

// Only the pinned GitHub avatar can be fetched. Query parameters are cache keys, never URLs.
export async function GET() {
  try {
    const avatar = await fetchAvatar();
    return new Response(await avatar.arrayBuffer(), {
      headers: {
        "Content-Type": avatar.headers.get("content-type")!,
        "Cache-Control": `public, max-age=${CACHE_SECONDS}`,
      },
    });
  } catch {
    const fallback = await readFile(process.cwd() + "/public" + FALLBACK_PORTRAIT.src);
    return new Response(new Uint8Array(fallback), {
      headers: { "Content-Type": "image/png", "Cache-Control": "no-store" },
    });
  }
}
