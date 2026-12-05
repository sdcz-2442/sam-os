import type { Document } from "./types";

// Reference letters and certificates, shown as PDFs in Finder.
// Remove private phone numbers and emails of referees before adding a file.
// TODO(sam): add the letters to public/sam/documents/ and list them here.
export const documents: Document[] = [];
// Example:
// {
//   id: "reference-acme",
//   title: { de: "Arbeitszeugnis Acme (EN)", en: "Work reference Acme (EN)", es: "Carta de referencia Acme (EN)", ca: "Carta de referència Acme (EN)", it: "Referenza Acme (EN)" },
//   issuer: "Acme AG",
//   date: "2025",
//   folder: "references",
//   file: "/sam/documents/reference-acme.pdf",
//   language: "en",
//   // Our translations of the letter, Markdown. Sam checks each one.
//   translation: { de: "...", es: "...", ca: "...", it: "..." },
// },
