import type { Localized } from "./types";

// Weather widget and Weather app, in this order. The first one is the default.
export interface Place {
  id: string;
  name: string;
  country: Localized;
  latitude: number;
  longitude: number;
  // IANA time zone, for the local time in the widget.
  timeZone: string;
}

const spain: Localized = { de: "Spanien", en: "Spain", es: "España", ca: "Espanya", it: "Spagna" };
const switzerland: Localized = { de: "Schweiz", en: "Switzerland", es: "Suiza", ca: "Suïssa", it: "Svizzera" };

export const places: Place[] = [
  { id: "lleida", name: "Lleida", country: spain, latitude: 41.6176, longitude: 0.62, timeZone: "Europe/Madrid" },
  { id: "barcelona", name: "Barcelona", country: spain, latitude: 41.3874, longitude: 2.1686, timeZone: "Europe/Madrid" },
  { id: "zurich", name: "Zürich", country: switzerland, latitude: 47.3769, longitude: 8.5417, timeZone: "Europe/Zurich" },
  { id: "tann", name: "Tann", country: switzerland, latitude: 47.2697, longitude: 8.8517, timeZone: "Europe/Zurich" },
];
