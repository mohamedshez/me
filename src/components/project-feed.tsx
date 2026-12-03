import type { ProjectFeed } from "@/lib/types";
import { formatDate } from "@/lib/format";
export function FeedStatus({ status, fetchedAt }: { status: ProjectFeed["status"]; fetchedAt?: string | null }) {
  return <span className="feed-status" role="status">{status === "available" ? `Public GitHub · refreshed ${formatDate(fetchedAt ?? null)} · daily sync` : "Public GitHub feed temporarily unavailable."}</span>;
}
