import type { Localized } from "./types";
import { fromCv } from "./cv";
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
    role: fromCv((cv) => cv.headline),
    productFirst: false,
    projectOrder: [],
    metaTitle: `${profile.fullName} · Full-stack software engineer`,
    metaDescription: "Full-stack software engineer in Zürich with an eye for product. Portfolio built as a small operating system.",
  },
  dev: {
    headline: fromCv((cv) => cv.headline),
    role: fromCv((cv) => cv.headline),
    productFirst: false,
    projectOrder: [],
    metaTitle: `${profile.fullName} · Full-stack software engineer`,
    metaDescription: "Full-stack software engineer in Zürich: C#/.NET, TypeScript, APIs and data pipelines.",
  },
  tpo: {
    headline: fromCv((cv) => cv.tpo.headline),
    role: fromCv((cv) => cv.tpo.headline),
    productFirst: true,
    projectOrder: [],
    metaTitle: `${profile.fullName} · Technical Product Owner`,
    metaDescription: "Technical Product Owner in Zürich with five years as a full-stack software engineer.",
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
