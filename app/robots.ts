import type { MetadataRoute } from "next";
import { profile } from "@/content";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = profile.siteUrl.replace(/\/$/, "");
  // The CV pages are printed to PDF; the desktop pages carry the same text.
  return { rules: { userAgent: "*", allow: "/", disallow: "/cv/" }, sitemap: `${base}/sitemap.xml` };
}
