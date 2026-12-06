import type { MetadataRoute } from "next";
import { profile, projects } from "@/content";

export const dynamic = "force-static";

// Every address that opens a window; project pages come from content/projects.
const PATHS = ["", "dev", "tpo", "about", "experience", "portfolio", "references", "contact", "metrics"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl.replace(/\/$/, "");
  return [
    ...PATHS.map((path) => ({ url: `${base}/${path}` })),
    ...projects.map((project) => ({ url: `${base}/portfolio/${project.slug}` })),
  ];
}
