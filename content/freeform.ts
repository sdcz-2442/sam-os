import type { Localized } from "./types";

// Cards on the Freeform board: architecture diagrams and product work.
export interface BoardCard {
  image: string;
  title: Localized;
}

export const boardCards: BoardCard[] = [];
