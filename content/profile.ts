import type { Profile } from "./types";
import { asset } from "@/lib/asset";

export const profile: Profile = {
  name: "Sam",
  fullName: "Samantha Conus",
  headline: {
    de: "Full-Stack Software Engineer in Zürich, mit Blick fürs Produkt",
    en: "Full-stack software engineer in Zürich, with an eye for product",
    es: "Ingeniera de software full-stack en Zúrich, con ojo de producto",
    ca: "Enginyera de programari full-stack a Zuric, amb ull de producte",
    it: "Full-stack software engineer a Zurigo, con occhio per il prodotto",
  },
  location: "Zürich",
  email: "samanthaconus@gmail.com",
  photo: asset("/sam/photo.webp"),
  cvPhoto: asset("/sam/cv-photo.webp"),
  socials: {
    github: "https://github.com/sdcz-2442",
    linkedin: "https://www.linkedin.com/in/samanthaconus",
  },
  // GitHub Pages project site; the repo is sdcz-2442/sam-os. Change this
  // (and nothing else) if a custom domain comes later (f-030).
  siteUrl: "https://sdcz-2442.github.io/sam-os",
  analytics: {
    // Umami Cloud website for sdcz-2442.github.io (public id, not a secret).
    umamiWebsiteId: "1a611bab-25fe-4172-af93-8b0b5fbaa24e",
    returningVisitors: true,
  },
};
