import type { NextConfig } from "next";
import { AVATAR_HOST, AVATAR_PATH } from "./src/lib/portrait";
import { CACHE_SECONDS } from "./src/lib/repositories";

// Next.js and the theme script use inline scripts, so 'unsafe-inline' stays. Nothing loads from another site.
const development = process.env.NODE_ENV === "development";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${development ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // GitHub sends max-age=300; hold optimized images for the site's 24-hour refresh window.
    minimumCacheTTL: CACHE_SECONDS,
    localPatterns: [
      { pathname: "/portrait" },
      { pathname: "/images/**", search: "" },
      { pathname: "/projects/**", search: "" },
    ],
    remotePatterns: [{ protocol: "https", hostname: AVATAR_HOST, pathname: AVATAR_PATH }],
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "Content-Security-Policy", value: contentSecurityPolicy },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }];
  },
};
export default config;
