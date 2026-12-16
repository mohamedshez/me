"use client";

import Image from "next/image";
import { useState } from "react";
import { FALLBACK_PORTRAIT, type Portrait } from "@/lib/portrait";

export function PortraitImage({ portrait }: { portrait: Portrait }) {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  const image = failedSource === portrait.src ? FALLBACK_PORTRAIT : portrait;
  return <Image src={image.src} alt="Portrait of Mohamed Shez" width={image.width} height={image.height}
    sizes="(max-width: 760px) 258px, 338px" loading="eager" fetchPriority="high" className="profile-portrait"
    onError={() => { if (image.src !== FALLBACK_PORTRAIT.src) setFailedSource(portrait.src); }} />;
}
