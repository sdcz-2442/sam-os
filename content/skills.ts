import type { Localized } from "./types";

// Shown in About This Mac. TODO(sam): her real stack.
export const technologies: string[] = ["TypeScript", "JavaScript", "React", "Next.js", "Node.js", "SQL", "Git"];

export const spokenLanguages: Localized = {
  de: "Spanisch, Katalanisch, Englisch, Deutsch",
  en: "Spanish, Catalan, English, German",
  es: "Español, catalán, inglés, alemán",
  ca: "Castellà, català, anglès, alemany",
};

// Year she started coding, for "years of experience". TODO(sam): confirm.
export const codingSince = 2020;
