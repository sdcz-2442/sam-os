import { fromCv, stripBold } from "./cv";
import type { AboutNote } from "./types";

// TODO(sam): review the personal and "why product" notes; they are drafts.

// The professional note reads the CV (content/cv): its About me and core skills.
export const professional: AboutNote = {
  title: fromCv((cv) => cv.headline),
  paragraphs: fromCv((cv) => cv.about.map(stripBold)),
  skills: fromCv((cv) => cv.skills.map((group) => ({ title: group.label, description: group.items }))),
};

export const personal: AboutNote = {
  title: { de: "Persönlich", en: "Personal", es: "Personal", ca: "Personal", it: "Personale" },
  paragraphs: {
    de: [
      "Zwischen Lleida und Barcelona zu Hause, heute im Zürcher Oberland.",
      "Ich liebe Tiere, vor allem Robben, Hunde und Capybaras.",
    ],
    en: [
      "At home between Lleida and Barcelona, now living near Zurich.",
      "I love animals, especially seals, dogs and capybaras.",
    ],
    es: [
      "De Lleida y Barcelona, y ahora vivo cerca de Zúrich.",
      "Me encantan los animales, sobre todo las focas, los perros y los capibaras.",
    ],
    ca: [
      "De Lleida i Barcelona, i ara visc a prop de Zuric.",
      "M'encanten els animals, sobretot les foques, els gossos i els capibares.",
    ],
    it: [
      "Di casa tra Lleida e Barcellona, ora vivo vicino a Zurigo.",
      "Adoro gli animali, soprattutto le foche, i cani e i capibara.",
    ],
  },
  skills: { de: [], en: [], es: [], ca: [], it: [] },
};

export const whyProduct: AboutNote = {
  title: {
    de: "Warum Produkt?",
    en: "Why product?",
    es: "¿Por qué producto?",
    ca: "Per què producte?",
    it: "Perché il prodotto?",
  },
  paragraphs: {
    // TODO(sam): in your own words, why Product Owner
    de: ["TODO"],
    en: ["TODO"],
    es: ["TODO"],
    ca: ["TODO"],
    it: ["TODO"],
  },
  skills: { de: [], en: [], es: [], ca: [], it: [] },
};
