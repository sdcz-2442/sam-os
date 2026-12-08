import type { Localized } from "./types";
import { asset } from "@/lib/asset";

// Cards on the Freeform board: how the site is built and how it is planned.
export interface BoardCard {
  image: string;
  title: Localized;
}

export const boardCards: BoardCard[] = [
  {
    image: asset("/sam/board/architecture.svg"),
    title: {
      de: "Architektur von SamOS",
      en: "SamOS architecture",
      es: "Arquitectura de SamOS",
      ca: "Arquitectura de SamOS",
      it: "Architettura di SamOS",
    },
  },
  {
    image: asset("/sam/board/personas.svg"),
    title: { de: "Personas", en: "Personas", es: "Personas", ca: "Persones", it: "Personas" },
  },
  {
    image: asset("/sam/board/story-map.svg"),
    title: {
      de: "Story Map eines Besuchs",
      en: "Story map of a visit",
      es: "Story map de una visita",
      ca: "Story map d'una visita",
      it: "Story map di una visita",
    },
  },
];
