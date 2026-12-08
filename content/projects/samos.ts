import type { Project } from "../types";

export const samos: Project = {
  slug: "samos",
  type: "personal",
  date: "2026-12",
  title: {
    de: "SamOS: dieses Portfolio",
    en: "SamOS: this portfolio",
    es: "SamOS: este portfolio",
    ca: "SamOS: aquest portfoli",
    it: "SamOS: questo portfolio",
  },
  summary: {
    de: "Mein Portfolio als kleines Betriebssystem: ein Desktop am Laptop, ein Homescreen am Handy, in fünf Sprachen.",
    en: "My portfolio as a small operating system: a desktop on laptops, a home screen on phones, in five languages.",
    es: "Mi portfolio como un pequeño sistema operativo: un escritorio en el portátil, una pantalla de inicio en el móvil, en cinco idiomas.",
    ca: "El meu portfoli com un petit sistema operatiu: un escriptori a l'ordinador, una pantalla d'inici al mòbil, en cinc idiomes.",
    it: "Il mio portfolio come un piccolo sistema operativo: una scrivania sul portatile, una schermata home sul telefono, in cinque lingue.",
  },
  body: {
    de: `**SamOS** ist eine statische Next.js Website, die wie macOS und iOS aussieht. Jeder Bereich ist ein Fenster oder eine App.

- Inhalte liegen getrennt vom Code in einem typisierten \`content/\` Ordner
- Fünf Sprachen, die erste Sprache des Browsers wird automatisch gewählt
- Geplant wie ein Produkt: Backlog mit User Stories, ein Ticket pro Pull Request`,
    en: `**SamOS** is a static Next.js site that looks like macOS and iOS. Every section is a window or an app.

- Content lives apart from the code in a typed \`content/\` folder
- Five languages, picked automatically from the browser
- Planned like a product: a backlog of user stories, one ticket per pull request`,
    es: `**SamOS** es una web estática en Next.js que parece macOS e iOS. Cada sección es una ventana o una app.

- El contenido vive separado del código en una carpeta \`content/\` tipada
- Cinco idiomas, elegidos automáticamente según el navegador
- Planificado como un producto: un backlog de historias de usuario, un ticket por pull request`,
    ca: `**SamOS** és una web estàtica en Next.js que sembla macOS i iOS. Cada secció és una finestra o una app.

- El contingut viu separat del codi en una carpeta \`content/\` tipada
- Cinc idiomes, triats automàticament segons el navegador
- Planificat com un producte: un backlog d'històries d'usuari, un tiquet per pull request`,
    it: `**SamOS** è un sito statico in Next.js che sembra macOS e iOS. Ogni sezione è una finestra o un'app.

- I contenuti vivono separati dal codice in una cartella \`content/\` tipizzata
- Cinque lingue, scelte automaticamente in base al browser
- Pianificato come un prodotto: un backlog di user story, un ticket per pull request`,
  },
  tags: ["Next.js", "React", "TypeScript", "CSS", "GitHub Actions"],
  // TODO: screenshot once the site is live
  images: [],
  links: { code: "https://github.com/sdcz-2442/sam-os" },
};
