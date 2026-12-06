import {
  profile,
  projectCover,
  education,
  experiences,
  hobbies,
  personal,
  professional,
  projects,
  whyProduct,
  focusProfiles,
  orderForFocus,
  cvFor,
  stripBold,
  type AboutNote,
  type Focus,
  type SkillGroup,
} from "@/content";
import { tr, tx, type Language } from "@/lib/i18n";

// A link opens a URL, a project window, or another window of the OS.
export type NoteLink = { label: string; url?: string; project?: string; open?: "cv" | "mail" };
export type Note = {
  id: string;
  title: string;
  meta: string;
  section?: string;
  paragraphs: string[];
  bullets?: string[];
  links?: NoteLink[];
  image?: string;
};
export type NoteFolder = { id: string; title: string; notes: Note[] };

export const DEFAULT_NOTE_ID = "professional";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const FOLDER_TITLES: Record<Language, Record<string, string>> = {
  de: { about: "Über mich", experience: "Erfahrung", education: "Ausbildung", hobbies: "Hobbys", projects: "Projekte", professional: "Beruflich", personal: "Persönlich" },
  en: { about: "About me", experience: "Experience", education: "Education", hobbies: "Hobbies", projects: "Projects", professional: "Professional", personal: "Personal" },
  es: { about: "Sobre mí", experience: "Experiencia", education: "Formación", hobbies: "Aficiones", projects: "Proyectos", professional: "Profesional", personal: "Personal" },
  ca: { about: "Sobre mi", experience: "Experiència", education: "Formació", hobbies: "Aficions", projects: "Projectes", professional: "Professional", personal: "Personal" },
  it: { about: "Chi sono", experience: "Esperienza", education: "Formazione", hobbies: "Hobby", projects: "Progetti", professional: "Professionale", personal: "Personale" },
};

const skillBullets = (skills: SkillGroup[]) =>
  skills.map((skill) => `${skill.title}: ${skill.description}`);

const aboutNote = (id: string, title: string, note: AboutNote, language: Language, links: NoteLink[] = []): Note => ({
  id,
  title,
  meta: tr(note.title, language),
  paragraphs: tr(note.paragraphs, language),
  bullets: skillBullets(tr(note.skills, language)),
  links,
});

// CV, Mail and profiles under the professional note: the next step after reading.
const contactLinks = (language: Language): NoteLink[] => [
  { label: tx(language, "Lebenslauf öffnen", "Open my CV", "Abrir mi CV", "Obrir el meu CV", "Apri il mio CV"), open: "cv" },
  { label: tx(language, "Schreib mir", "Write to me", "Escríbeme", "Escriu-me", "Scrivimi"), open: "mail" },
  ...(profile.socials.linkedin ? [{ label: "LinkedIn", url: profile.socials.linkedin }] : []),
  ...(profile.socials.github ? [{ label: "GitHub", url: profile.socials.github }] : []),
];

export const experienceNoteId = (experience: { id: string }) => `experience-${slugify(experience.id)}`;

export const educationNoteId = (entry: { id: string }) => `education-${slugify(entry.id)}`;

// Content still marked TODO stays off the site until it is written.
const isUnwritten = (text: string) => text.trim() === "" || text.trim().startsWith("TODO");
const isPlaceholder = (note: Note) =>
  isUnwritten(note.title) || note.paragraphs.length === 0 || note.paragraphs.every(isUnwritten);

export const buildNoteFolders = (language: Language, focus: Focus = "balanced"): NoteFolder[] => {
  const titles = FOLDER_TITLES[language];
  const whyTitle = tr(whyProduct.title, language);
  // The professional note follows the focus: its role and the order of the skills.
  const cv = cvFor(language, focus);
  const professionalNote = {
    ...aboutNote("professional", titles.professional, professional, language, contactLinks(language)),
    meta: tr(focusProfiles[focus].role, language),
    paragraphs: cv.about.map(stripBold),
    bullets: cv.skills.map((group) => `${group.label}: ${group.items}`),
  };

  const folders: NoteFolder[] = [
    {
      id: "about",
      title: titles.about,
      notes: [
        professionalNote,
        aboutNote("personal", titles.personal, personal, language),
        aboutNote("why-product", whyTitle, whyProduct, language),
      ],
    },
    {
      id: "experience",
      title: titles.experience,
      notes: experiences.map((experience) => ({
        id: experienceNoteId(experience),
        title: tr(experience.company, language),
        meta: tr(experience.period, language),
        paragraphs: [tr(experience.role, language), tr(experience.description, language)],
        bullets: tr(experience.achievements, language),
        links: [
          ...(experience.companyLink ? [{ label: tr(experience.company, language), url: experience.companyLink }] : []),
          ...(experience.projects ?? [])
            .map((slug) => projects.find((project) => project.slug === slug))
            .filter((project) => project !== undefined)
            .map((project) => ({ label: tr(project.title, language), project: project.slug })),
        ],
      })),
    },
    {
      id: "education",
      title: titles.education,
      notes: education.map((entry) => ({
        id: educationNoteId(entry),
        title: entry.school,
        meta: tr(entry.period, language),
        paragraphs: [
          tr(entry.degree, language),
          ...(entry.description ? [tr(entry.description, language)] : []),
        ],
        links: entry.link ? [{ label: entry.school, url: entry.link }] : [],
      })),
    },
    {
      id: "hobbies",
      title: titles.hobbies,
      notes: [
        {
          id: "hobbies",
          title: tr(hobbies.title, language),
          meta: tr(hobbies.meta, language),
          paragraphs: tr(hobbies.paragraphs, language),
          bullets: tr(hobbies.bullets, language),
        },
      ],
    },
    {
      id: "projects",
      title: titles.projects,
      notes: orderForFocus(projects, focus).map((project) => ({
        id: `project-${project.slug}`,
        title: tr(project.title, language),
        meta: tx(language, "Projekt", "Project", "Proyecto", "Projecte", "Progetto"),
        paragraphs: [tr(project.summary, language)],
        links: [{ label: tr(project.title, language), project: project.slug }],
        image: projectCover(project),
      })),
    },
  ];

  return folders
    .map((folder) => ({
      ...folder,
      notes: folder.notes
        .filter((note) => !isPlaceholder(note))
        .map((note) => ({ ...note, bullets: note.bullets?.filter((bullet) => !bullet.endsWith(": TODO")) })),
    }))
    .filter((folder) => folder.notes.length > 0);
};

export const FIRST_EXPERIENCE_NOTE_ID = experiences[0]
  ? experienceNoteId(experiences[0])
  : DEFAULT_NOTE_ID;

export const findFolderByNoteId = (folders: NoteFolder[], noteId: string) =>
  folders.find((folder) => folder.notes.some((note) => note.id === noteId)) ?? folders[0];
