// Sam's CV, one file per language. Text may use **bold** for the key phrase of
// a bullet, as in her CV master. The developer version is the base; the TPO
// version replaces only what `tpo` lists.

export interface CvJob {
  id: string;
  title: string;
  period: string;
  // Italic line under the title: the employer, or a short description.
  org: string;
  place: string;
  bullets: string[];
}

export interface SkillGroup {
  label: string;
  items: string;
  // Left aligned instead of justified: a justified line with very wide word
  // gaps comes out of the PDF in the wrong word order (CV readers, ATS).
  left?: boolean;
}

export interface CvData {
  // Public contact line. Birth date, address and phone stay off the site.
  location: string;
  permit: string;
  headline: string;
  sections: {
    about: string;
    highlights: string;
    skills: string;
    experience: string;
    softSkills: string;
    languages: string;
    certifications: string;
    education: string;
    quote: string;
  };
  about: string[];
  highlights: string[];
  skills: SkillGroup[];
  jobs: CvJob[];
  softSkills: { title: string; text: string }[];
  languages: string[];
  certifications: string[];
  education: { degree: string; school: string; detail: string }[];
  quote: { text: string; author: string };
  // What the Technical Product Owner version changes.
  tpo: {
    headline: string;
    about: string[];
    // Replaces the skill group with the same label.
    skills: SkillGroup[];
    // Replaces single bullets: job id and bullet index.
    bullets: { job: string; index: number; text: string }[];
  };
}
