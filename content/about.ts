import type { AboutNote } from "./types";

// TODO(sam): review every language; these are drafts.

export const professional: AboutNote = {
  title: {
    de: "Full Stack Entwicklerin",
    en: "Full stack developer",
    es: "Desarrolladora full stack",
    ca: "Desenvolupadora full stack",
  },
  paragraphs: {
    de: [
      "Ich baue Webanwendungen von der Datenbank bis zur Oberfläche und achte darauf, dass sie für die Menschen funktionieren, die sie benutzen.",
      "Am liebsten arbeite ich nah am Team und an den Nutzerinnen und Nutzern: Anforderungen klären, Prioritäten setzen und dann sauber umsetzen.",
    ],
    en: [
      "I build web applications from the database to the interface, and I care that they work for the people who use them.",
      "I like working close to the team and to users: clarify what is needed, set priorities, then build it properly.",
    ],
    es: [
      "Construyo aplicaciones web desde la base de datos hasta la interfaz, y me importa que funcionen para quien las usa.",
      "Me gusta trabajar cerca del equipo y de los usuarios: aclarar qué hace falta, priorizar y luego construirlo bien.",
    ],
    ca: [
      "Construeixo aplicacions web des de la base de dades fins a la interfície, i m'importa que funcionin per a qui les fa servir.",
      "M'agrada treballar a prop de l'equip i dels usuaris: aclarir què cal, prioritzar i després construir-ho bé.",
    ],
  },
  skills: {
    de: [
      { title: "Frontend", description: "TODO" },
      { title: "Backend", description: "TODO" },
      { title: "Produkt", description: "User Stories, Priorisierung, Abstimmung mit Stakeholdern" },
    ],
    en: [
      { title: "Frontend", description: "TODO" },
      { title: "Backend", description: "TODO" },
      { title: "Product", description: "User stories, prioritisation, working with stakeholders" },
    ],
    es: [
      { title: "Frontend", description: "TODO" },
      { title: "Backend", description: "TODO" },
      { title: "Producto", description: "Historias de usuario, priorización, trabajo con stakeholders" },
    ],
    ca: [
      { title: "Frontend", description: "TODO" },
      { title: "Backend", description: "TODO" },
      { title: "Producte", description: "Històries d'usuari, priorització, treball amb stakeholders" },
    ],
  },
};

export const personal: AboutNote = {
  title: { de: "Persönlich", en: "Personal", es: "Personal", ca: "Personal" },
  paragraphs: {
    de: [
      "Aufgewachsen zwischen Quito, Lleida und Barcelona, heute zu Hause im Zürcher Oberland.",
      "Ich liebe Tiere, vor allem Robben, Hunde und Capybaras.",
    ],
    en: [
      "Grew up between Quito, Lleida and Barcelona, now at home near Zurich.",
      "I love animals, especially seals, dogs and capybaras.",
    ],
    es: [
      "Crecí entre Quito, Lleida y Barcelona, y ahora vivo cerca de Zúrich.",
      "Me encantan los animales, sobre todo las focas, los perros y los capibaras.",
    ],
    ca: [
      "Vaig créixer entre Quito, Lleida i Barcelona, i ara visc a prop de Zuric.",
      "M'encanten els animals, sobretot les foques, els gossos i els capibares.",
    ],
  },
  skills: { de: [], en: [], es: [], ca: [] },
};

export const whyProduct: AboutNote = {
  title: { de: "Warum Produkt?", en: "Why product?", es: "¿Por qué producto?", ca: "Per què producte?" },
  paragraphs: {
    // TODO(sam): in your own words, why Product Owner
    de: ["TODO"],
    en: ["TODO"],
    es: ["TODO"],
    ca: ["TODO"],
  },
  skills: { de: [], en: [], es: [], ca: [] },
};
