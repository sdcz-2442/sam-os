import type { Profile } from "./types";

export const profile: Profile = {
  name: "Sam",
  fullName: "Samantha Conus",
  headline: {
    de: "Full Stack Entwicklerin in Zürich, mit Blick fürs Produkt",
    en: "Full stack developer in Zurich, with an eye for product",
    es: "Desarrolladora full stack en Zúrich, con ojo de producto",
    ca: "Desenvolupadora full stack a Zuric, amb ull de producte",
    it: "Sviluppatrice full stack a Zurigo, con occhio per il prodotto",
  },
  location: "Zürich",
  email: "samanthaconus@gmail.com",
  // TODO(sam): add public/sam/cv-en.pdf and public/sam/cv-de.pdf, then:
  // cv: { en: "/sam/cv-en.pdf", de: "/sam/cv-de.pdf" },
  cv: undefined,
  // TODO(sam): portrait, square, at least 600x600
  photo: "/sam/photo.svg",
  socials: {
    github: "https://github.com/sdcz-2442",
    linkedin: "https://www.linkedin.com/in/samanthaconus",
  },
  // TODO: final URL once the repo name or the domain is decided
  siteUrl: "https://sdcz-2442.github.io",
};
