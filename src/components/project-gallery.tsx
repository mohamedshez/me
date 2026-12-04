import Image from "next/image";
import galleryManifest from "@/content/project-gallery.json";
import { formatDate } from "@/lib/format";

type GalleryImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  kind: string;
  reviewedAt: string;
};

// Server-only use, after the route's current visibility gate. Fixed, reviewed
// assets: average O(1) key lookup and at most two images; no client gallery JS.
const galleries: ReadonlyMap<string, readonly GalleryImage[]> = new Map(Object.entries(galleryManifest));

export function ProjectGallery({ projectKey }: { projectKey: string }) {
  const images = galleries.get(projectKey);
  if (!images?.length) return null;
  return <section aria-labelledby="project-gallery-heading" className="my-12" data-testid="project-gallery">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div><span className="eyebrow">A closer look</span><h2 id="project-gallery-heading">Project visuals.</h2></div>
      <p className="text-sm">Select an image to view it full size.</p>
    </div>
    <div className={`grid gap-6 ${images.length > 1 ? "md:grid-cols-2" : ""}`}>
      {images.map((item, index) => <figure key={item.src} className="min-w-0 overflow-hidden border border-line bg-surface">
        <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`View ${item.title} full size (opens in a new tab)`} className="block bg-tint p-3 focus-visible:outline-offset-[-4px]">
          <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes={images.length > 1 ? "(min-width: 768px) 560px, 100vw" : "(min-width: 1240px) 1148px, 100vw"} loading="lazy" className="h-auto max-h-[36rem] w-full object-contain" />
        </a>
        <figcaption className="border-t border-line p-5">
          <span className="font-code text-sm text-blue">{String(index + 1).padStart(2, "0")} / {item.kind}</span>
          <p className="mt-2 font-medium text-ink">{item.title}</p>
          <p className="mt-2 text-sm">{item.kind === "Public README screenshot" ? "Published project image · reviewed" : "Captured"} <time dateTime={item.reviewedAt}>{formatDate(item.reviewedAt)}</time>. Snapshot; the current version may differ.</p>
        </figcaption>
      </figure>)}
    </div>
  </section>;
}
