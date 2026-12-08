import type { MetadataRoute } from "next";
import { profile } from "@/content";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = profile.siteUrl.replace(/\/$/, "");
  const path = new URL(base).pathname.replace(/\/$/, "");
  // The CV pages are printed to PDF; the desktop pages carry the same text.
  // They also carry noindex, which is what counts on a project site: crawlers
  // only read robots.txt at the domain root.
  return { rules: { userAgent: "*", allow: `${path}/`, disallow: `${path}/cv/` }, sitemap: `${base}/sitemap.xml` };
}
