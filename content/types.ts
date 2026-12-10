import type { Language, Localized } from "@/lib/i18n";

export type { Localized };

export interface Profile {
  // How the site calls her everywhere.
  name: string;
  fullName: string;
  headline: Localized;
  location: string;
  email: string;
  photo: string;
  /** Photo for the CV, slightly taller than wide like the circle in her template. */
  cvPhoto: string;
  socials: { linkedin?: string; github?: string };
  siteUrl: string;
  analytics: {
    // Umami Cloud website id. Empty: no analytics script at all.
    umamiWebsiteId: string;
    // Anonymous visit counter in the browser, described in the privacy notice.
    returningVisitors: boolean;
  };
}

export interface SkillGroup {
  title: string;
  description: string;
}

export interface AboutNote {
  title: Localized;
  paragraphs: Localized<string[]>;
  skills: Localized<SkillGroup[]>;
}

export interface Experience {
  id: string;
  company: Localized;
  period: Localized;
  role: Localized;
  description: Localized;
  achievements: Localized<string[]>;
  companyLink?: string;
  // Slugs of projects in content/projects.
  projects?: string[];
}

export interface Education {
  id: string;
  school: string;
  period: Localized;
  degree: Localized;
  description?: Localized;
  link?: string;
}

export type ProjectType = "professional" | "academic" | "personal";

export interface Project {
  slug: string;
  title: Localized;
  summary: Localized;
  // Markdown.
  body: Localized;
  type: ProjectType;
  // "YYYY-MM"
  date: string;
  tags: string[];
  // First image is the cover. Paths under public/.
  images: string[];
  video?: string;
  links?: { live?: string; code?: string };
  // Hidden from the site while true.
  draft?: boolean;
}

export interface Document {
  id: string;
  title: Localized;
  issuer: string;
  date: string;
  folder: "references" | "certificates";
  // A PDF under public/sam/documents/.
  file: string;
  // The language the original is written in.
  language: Language;
  // Optional translation laid over the page, shown first to visitors in another
  // language and marked as a translation (see components/os/lens-overlay.tsx).
  overlay?: OverlayBlock[];
}

export interface OverlayBlock {
  // [left, top, width, height] as fractions of the page.
  box: [number, number, number, number];
  align?: "left" | "right";
  // Lines starting with "- " render as a list.
  text: Partial<Localized>;
}

export interface Hobbies {
  title: Localized;
  meta: Localized;
  paragraphs: Localized<string[]>;
  bullets: Localized<string[]>;
}
