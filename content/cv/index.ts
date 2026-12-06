import type { Language, Localized } from "@/lib/i18n";
import type { CvData, CvJob } from "./types";
import { cvCa } from "./ca";
import { cvDe } from "./de";
import { cvEn } from "./en";
import { cvEs } from "./es";
import { cvIt } from "./it";

export type { CvData, CvJob };

export const cvData: Localized<CvData> = { de: cvDe, en: cvEn, es: cvEs, ca: cvCa, it: cvIt };

// The CV for a language and focus: the developer version, with the TPO changes
// applied for the "tpo" focus. "balanced" and "dev" use the developer version.
export const cvFor = (language: Language, focus: "balanced" | "dev" | "tpo" = "balanced"): CvData => {
  const base = cvData[language];
  if (focus !== "tpo") return base;
  const { tpo } = base;
  return {
    ...base,
    headline: tpo.headline,
    about: tpo.about,
    skills: base.skills.map((group) => tpo.skills.find((entry) => entry.label === group.label) ?? group),
    jobs: base.jobs.map((job) => ({
      ...job,
      bullets: job.bullets.map(
        (bullet, index) => tpo.bullets.find((entry) => entry.job === job.id && entry.index === index)?.text ?? bullet,
      ),
    })),
  };
};

// Plain text of a CV line, for places that do not render **bold**.
export const stripBold = (text: string) => text.replace(/\*\*/g, "");

// One value per language taken from the CV data.
export const fromCv = <T>(pick: (cv: CvData) => T): Localized<T> => ({
  de: pick(cvDe),
  en: pick(cvEn),
  es: pick(cvEs),
  ca: pick(cvCa),
  it: pick(cvIt),
});
