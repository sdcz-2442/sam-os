import type { Localized } from "./types";
import { profile } from "./profile";

// The same site with two emphases: /dev for developer roles, /tpo for
// Technical Product Owner roles, / balanced. TODO(sam): review the wording.
export type Focus = "balanced" | "dev" | "tpo";
export const FOCUS_ROUTES = ["dev", "tpo"] as const;

export interface FocusProfile {
  // Under her name: About This Mac, the CV, Terminal.
  headline: Localized;
  // Title of the professional note in Notes.
  role: Localized;
  // Product skills before technical ones.
  productFirst: boolean;
  // Projects shown first, by slug.
  projectOrder: string[];
  // Search engines and link previews.
  metaTitle: string;
  metaDescription: string;
}

export const focusProfiles: Record<Focus, FocusProfile> = {
  balanced: {
    headline: profile.headline,
    role: {
      de: "Full Stack Entwicklerin",
      en: "Full stack developer",
      es: "Desarrolladora full stack",
      ca: "Desenvolupadora full stack",
      it: "Sviluppatrice full stack",
    },
    productFirst: false,
    projectOrder: [],
    metaTitle: `${profile.fullName} · Full stack developer`,
    metaDescription: "Full stack developer in Zurich with an eye for product. Portfolio built as a small operating system.",
  },
  dev: {
    headline: {
      de: "Full Stack Entwicklerin in Zürich",
      en: "Full stack developer in Zurich",
      es: "Desarrolladora full stack en Zúrich",
      ca: "Desenvolupadora full stack a Zuric",
      it: "Sviluppatrice full stack a Zurigo",
    },
    role: {
      de: "Full Stack Entwicklerin",
      en: "Full stack developer",
      es: "Desarrolladora full stack",
      ca: "Desenvolupadora full stack",
      it: "Sviluppatrice full stack",
    },
    productFirst: false,
    projectOrder: [],
    metaTitle: `${profile.fullName} · Full stack developer`,
    metaDescription: "Full stack developer in Zurich: web applications from the database to the interface.",
  },
  tpo: {
    headline: {
      de: "Technical Product Owner mit Full Stack Hintergrund",
      en: "Technical Product Owner with a full stack background",
      es: "Technical Product Owner con experiencia full stack",
      ca: "Technical Product Owner amb experiència full stack",
      it: "Technical Product Owner con esperienza full stack",
    },
    role: {
      de: "Technical Product Owner",
      en: "Technical Product Owner",
      es: "Technical Product Owner",
      ca: "Technical Product Owner",
      it: "Technical Product Owner",
    },
    productFirst: true,
    projectOrder: [],
    metaTitle: `${profile.fullName} · Technical Product Owner`,
    metaDescription: "Technical Product Owner in Zurich with a full stack developer background.",
  },
};

export const isFocus = (value: unknown): value is Focus =>
  value === "balanced" || value === "dev" || value === "tpo";

// Projects in focus order: the listed slugs first, then the rest as they are.
export const orderForFocus = <T extends { slug: string }>(items: T[], focus: Focus) => {
  const order = focusProfiles[focus].projectOrder;
  const rank = (slug: string) => (order.includes(slug) ? order.indexOf(slug) : order.length);
  return [...items].sort((left, right) => rank(left.slug) - rank(right.slug));
};

// Skill groups in focus order: product skills first for the TPO focus.
export const skillsForFocus = <T extends { title: string }>(skills: T[], focus: Focus) => {
  if (!focusProfiles[focus].productFirst) return skills;
  const isProduct = (skill: T) => /produ|prodot/i.test(skill.title);
  return [...skills.filter(isProduct), ...skills.filter((skill) => !isProduct(skill))];
};
