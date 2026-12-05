// Copy this file to content/projects/<slug>.ts, fill it in,
// and add it to the list in content/projects/index.ts.
import type { Project } from "../types";

export const myProject: Project = {
  slug: "my-project", // the URL becomes /portfolio/my-project
  type: "professional", // "professional" | "academic" | "personal"
  date: "2026-01", // YYYY-MM
  title: { de: "TODO", en: "TODO", es: "TODO", ca: "TODO", it: "TODO" },
  summary: { de: "TODO", en: "TODO", es: "TODO", ca: "TODO", it: "TODO" },
  // Markdown: **bold**, lists with "- ", links with [text](url)
  body: { de: "TODO", en: "TODO", es: "TODO", ca: "TODO", it: "TODO" },
  tags: ["TODO"],
  images: [], // e.g. "/sam/projects/my-project/cover.webp" (first one is the cover)
  video: undefined,
  links: { live: undefined, code: undefined },
  draft: true, // remove when ready to show
};
