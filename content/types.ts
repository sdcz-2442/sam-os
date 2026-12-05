import type { Localized } from "@/lib/i18n";

export type { Localized };

export interface Profile {
  // How the site calls her everywhere.
  name: string;
  fullName: string;
  headline: Localized;
  location: string;
  email: string;
  // Paths under public/, one CV per language; missing languages fall back to `en`.
  // Leave it out while there is no CV online: the site then offers it by email.
  cv?: { en: string } & Partial<Localized>;
  photo: string;
  socials: { linkedin?: string; github?: string };
  siteUrl: string;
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
  company: string;
  period: string;
  role: Localized;
  description: Localized;
  achievements: Localized<string[]>;
  companyLink?: string;
  // Slugs of projects in content/projects.
  projects?: string[];
}

export interface Education {
  school: string;
  period: string;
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
}

export interface Hobbies {
  title: Localized;
  meta: Localized;
  paragraphs: Localized<string[]>;
  bullets: Localized<string[]>;
}
