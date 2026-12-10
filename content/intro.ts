import type { Language } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { fromCv } from "./cv";
import { hobbies } from "./hobbies";
import { profile } from "./profile";
import type { Localized } from "./types";

// Intro.mov: a short film of slides about Sam. The page /intro/<language>
// draws it frame by frame and `npm run intro:video` records it to
// public/sam/intro/, one file per language and time of day (the greeting
// slide changes with the visitor's clock). Change a text here, then record again.

export type IntroTime = "morning" | "afternoon" | "evening" | "night";
export const INTRO_TIMES: readonly IntroTime[] = ["morning", "afternoon", "evening", "night"];

// Morning 5 to 12, afternoon 12 to 18, evening 18 to 22, night 22 to 5.
export const introTimeAt = (hour: number): IntroTime =>
  hour >= 5 && hour < 12 ? "morning" : hour >= 12 && hour < 18 ? "afternoon" : hour >= 18 && hour < 22 ? "evening" : "night";

export const introVideoSrc = (language: Language, time: IntroTime) => asset(`/sam/intro/intro-${language}-${time}.mp4`);
// First frame with her photo, for the player and the YouTube thumbnail.
export const introPosterSrc = (language: Language) => asset(`/sam/intro/poster-${language}.jpg`);

// Small helper: one value per language, in the order de, en, es, ca, it.
const l = (de: string, en: string, es: string, ca: string, it: string): Localized => ({ de, en, es, ca, it });
const ll = (de: string[], en: string[], es: string[], ca: string[], it: string[]): Localized<string[]> => ({ de, en, es, ca, it });

const yearOf = (period: string) => period.match(/\d{4}/)?.[0] ?? "";
// "AWS (Lambda, SQS, SNS), CI/CD" splits into two items, not four.
const splitSkills = (items: string) => items.split(/,\s*(?![^()]*\))/);

export interface IntroStep {
  year: string;
  title: string;
  detail: string;
}

export const intro = {
  photo: profile.photo,
  // 1 Hello
  hello: l("Hoi, ich bin Sam.", "Hi, I'm Sam.", "Hola, soy Sam.", "Hola, soc la Sam.", "Ciao, sono Sam."),
  headline: profile.headline,
  // 2 Promise
  promise: l(
    "Ich mache aus komplexen Anforderungen Software, die bleibt.",
    "I turn complex business needs into software that lasts.",
    "Convierto necesidades de negocio complejas en software que perdura.",
    "Converteixo necessitats de negoci complexes en programari que perdura.",
    "Trasformo esigenze di business complesse in software che dura.",
  ),
  promiseDetail: l(
    "Über 5 Jahre mit C#/.NET, TypeScript und Cloud",
    "5+ years with C#/.NET, TypeScript and the cloud",
    "Más de 5 años con C#/.NET, TypeScript y la nube",
    "Més de 5 anys amb C#/.NET, TypeScript i el núvol",
    "Oltre 5 anni con C#/.NET, TypeScript e il cloud",
  ),
  // 3 Numbers
  numbersTitle: l("In Zahlen", "In numbers", "En cifras", "En xifres", "In cifre"),
  numbers: [
    { value: 5, suffix: "+", label: l("Jahre Erfahrung", "years of experience", "años de experiencia", "anys d'experiència", "anni di esperienza") },
    { value: 3, suffix: "", label: l("Firmen", "companies", "empresas", "empreses", "aziende") },
    { value: 2, suffix: "", label: l("Länder", "countries", "países", "països", "paesi") },
    { value: 5, suffix: "", label: l("Sprachen", "languages", "idiomas", "idiomes", "lingue") },
  ],
  // 4 Journey: studies, then every job from the CV, oldest first.
  journeyTitle: l("Von Worten zu Code", "From words to code", "De las letras al código", "De les lletres al codi", "Dalle parole al codice"),
  journey: ((): Localized<IntroStep[]> => {
    const studies = {
      literature: l(
        "Spanische Sprache und Literatur",
        "Spanish language and literature",
        "Lengua y literatura españolas",
        "Llengua i literatura espanyoles",
        "Lingua e letteratura spagnola",
      ),
      apps: l("App-Entwicklung", "App development", "Desarrollo de apps", "Desenvolupament d'apps", "Sviluppo di app"),
    };
    const now = l("Heute", "Now", "Hoy", "Avui", "Oggi");
    const nowDetail = l(
      "Deutsch Richtung C1, KI-Kurse",
      "German towards C1, AI courses",
      "Alemán hacia C1, cursos de IA",
      "Alemany cap al C1, cursos d'IA",
      "Tedesco verso il C1, corsi di IA",
    );
    const jobs = fromCv((cv) => cv.jobs.filter((job) => job.id !== "development").reverse());
    const steps = (language: Language): IntroStep[] => [
      { year: "2017", title: studies.literature[language], detail: "Lleida" },
      { year: "2020", title: studies.apps[language], detail: "Barcelona" },
      ...jobs[language].map((job) => ({ year: yearOf(job.period), title: job.org, detail: job.title })),
      { year: now[language], title: nowDetail[language], detail: "Zürich" },
    ];
    return { de: steps("de"), en: steps("en"), es: steps("es"), ca: steps("ca"), it: steps("it") };
  })(),
  // 5 What she built
  builtTitle: l("Was ich gebaut habe", "What I've built", "Lo que he construido", "El que he construït", "Cosa ho costruito"),
  built: [
    {
      title: l(
        "Plattform für Anlagevorschläge",
        "Investment proposal platform",
        "Plataforma de propuestas de inversión",
        "Plataforma de propostes d'inversió",
        "Piattaforma di proposte d'investimento",
      ),
      detail: l(
        "Von A bis Z für eine italienische Bank, in C# und JavaScript.",
        "End to end for an Italian bank, in C# and JavaScript.",
        "De principio a fin para un banco italiano, en C# y JavaScript.",
        "De cap a cap per a un banc italià, en C# i JavaScript.",
        "Dall'inizio alla fine per una banca italiana, in C# e JavaScript.",
      ),
    },
    {
      title: l(
        "Anti-Phishing und Risk Engines",
        "Anti-phishing and risk engines",
        "Antiphishing y motores de riesgo",
        "Antiphishing i motors de risc",
        "Antiphishing e motori di rischio",
      ),
      detail: l(
        "Sicherheit für digitale Signaturprozesse.",
        "Security for digital signature processes.",
        "Seguridad para procesos de firma digital.",
        "Seguretat per a processos de signatura digital.",
        "Sicurezza per i processi di firma digitale.",
      ),
    },
    {
      title: l("APIs und Datenpipelines", "APIs and data pipelines", "APIs y pipelines de datos", "APIs i pipelines de dades", "API e pipeline di dati"),
      detail: l(
        "REST, GraphQL und ETL mit C#, TypeScript und AWS.",
        "REST, GraphQL and ETL with C#, TypeScript and AWS.",
        "REST, GraphQL y ETL con C#, TypeScript y AWS.",
        "REST, GraphQL i ETL amb C#, TypeScript i AWS.",
        "REST, GraphQL ed ETL con C#, TypeScript e AWS.",
      ),
    },
  ],
  // 6 Toolbox: the CV's skill groups, a few items each.
  toolboxTitle: l("Werkzeugkasten", "Toolbox", "Caja de herramientas", "Caixa d'eines", "Cassetta degli attrezzi"),
  toolbox: fromCv((cv) => cv.skills.slice(0, 5).map((group) => ({ label: group.label, items: splitSkills(group.items).slice(0, 4) }))),
  // 7 Two hats
  hatsTitle: l(
    "Engineer mit Produktblick",
    "An engineer who thinks in product",
    "Ingeniera con visión de producto",
    "Enginyera amb visió de producte",
    "Ingegnera con visione di prodotto",
  ),
  hats: [
    {
      title: l("Engineering", "Engineering", "Ingeniería", "Enginyeria", "Engineering"),
      lines: ll(
        ["Entwirft APIs und Datenmodelle", "Modernisiert Legacy-Systeme", "Liefert sicheren, wartbaren Code"],
        ["Designs APIs and data models", "Modernizes legacy systems", "Ships secure, maintainable code"],
        ["Diseña APIs y modelos de datos", "Moderniza sistemas legacy", "Entrega código seguro y mantenible"],
        ["Dissenya APIs i models de dades", "Modernitza sistemes heretats", "Lliura codi segur i mantenible"],
        ["Progetta API e modelli di dati", "Modernizza sistemi legacy", "Rilascia codice sicuro e manutenibile"],
      ),
    },
    {
      title: l("Produkt", "Product", "Producto", "Producte", "Prodotto"),
      lines: ll(
        ["Erhebt Anforderungen mit Stakeholdern", "Macht daraus klare Prioritäten", "Spricht Business und Technik"],
        ["Gathers requirements with stakeholders", "Turns them into clear priorities", "Speaks both business and tech"],
        ["Recoge requisitos con los stakeholders", "Los convierte en prioridades claras", "Habla negocio y tecnología"],
        ["Recull requisits amb els stakeholders", "Els converteix en prioritats clares", "Parla negoci i tecnologia"],
        ["Raccoglie i requisiti con gli stakeholder", "Li trasforma in priorità chiare", "Parla business e tecnologia"],
      ),
    },
  ],
  // 8 How she works: three soft skills from the CV and Brian's quote, shortened.
  workTitle: l("Wie ich arbeite", "How I work", "Cómo trabajo", "Com treballo", "Come lavoro"),
  softSkills: fromCv((cv) => [cv.softSkills[0], cv.softSkills[1], cv.softSkills[3]].map((skill) => skill.title)),
  quote: l(
    "Samantha zeigte grosse Flexibilität bei der Arbeit mit einem völlig neuen Tech-Stack. […] Samantha hat sich stets als Teamplayerin erwiesen, und die Zusammenarbeit mit ihr war eine Freude.",
    "Samantha demonstrated extreme flexibility by working in a brand new tech stack. […] Samantha has always acted as a team player, and was a pleasure to work with.",
    "Samantha demostró una enorme flexibilidad al trabajar con un stack tecnológico completamente nuevo. […] Samantha siempre actuó como parte del equipo y fue un placer trabajar con ella.",
    "La Samantha va demostrar una gran flexibilitat treballant amb un stack tecnològic completament nou. […] La Samantha sempre va actuar com a part de l'equip i va ser un plaer treballar amb ella.",
    "Samantha ha dimostrato un'enorme flessibilità lavorando con uno stack tecnologico completamente nuovo. […] Samantha ha sempre agito da vera componente del team ed è stato un piacere lavorare con lei.",
  ),
  quoteAuthor: fromCv((cv) => cv.quote.author),
  // 9 Greeting in all five languages, for the visitor's time of day.
  greetings: {
    morning: l("Guten Morgen", "Good morning", "Buenos días", "Bon dia", "Buongiorno"),
    afternoon: l("Guten Tag", "Good afternoon", "Buenas tardes", "Bona tarda", "Buon pomeriggio"),
    evening: l("Guten Abend", "Good evening", "Buenas noches", "Bon vespre", "Buonasera"),
    night: l("Noch wach?", "Still up?", "¿Todavía no duermes?", "Encara no dorms?", "Non dormi ancora?"),
  } satisfies Record<IntroTime, Localized>,
  greetingCaption: l(
    "Fünf Sprachen. Diese Seite spricht sie alle.",
    "Five languages. This site speaks all of them.",
    "Cinco idiomas. Esta web los habla todos.",
    "Cinc idiomes. Aquesta web els parla tots.",
    "Cinque lingue. Questo sito le parla tutte.",
  ),
  // 9b Off the keyboard. TODO(sam): photos of Lily and Maya, gym or SUP.
  personalTitle: hobbies.meta,
  personalPhotos: [] as string[],
  personalHome: l(
    "Von Lleida und Barcelona nach Zürich.",
    "From Lleida and Barcelona to Zürich.",
    "De Lleida y Barcelona a Zúrich.",
    "De Lleida i Barcelona a Zuric.",
    "Da Lleida e Barcellona a Zurigo.",
  ),
  personalLikes: ll(
    ["Gym", "SUP im Sommer", "Musik", "Reisen", "Robben, immer"],
    ["Gym", "SUP in summer", "Music", "Travel", "Seals, always"],
    ["Gimnasio", "SUP en verano", "Música", "Viajar", "Focas, siempre"],
    ["Gimnàs", "SUP a l'estiu", "Música", "Viatjar", "Foques, sempre"],
    ["Palestra", "SUP d'estate", "Musica", "Viaggiare", "Foche, sempre"],
  ),
  personalDogs: l(
    "Lily an meiner Seite, Maya im Herzen.",
    "Lily by my side, Maya in my heart.",
    "Lily a mi lado, Maya en el corazón.",
    "La Lily al meu costat, la Maya al cor.",
    "Lily al mio fianco, Maya nel cuore.",
  ),
  // 10 Let's talk
  talk: l("Lass uns reden.", "Let's talk.", "Hablemos.", "Parlem.", "Parliamo."),
  facts: fromCv((cv) => [cv.location.split(",")[0], cv.permit]),
  available: l("Ab sofort verfügbar", "Available now", "Disponible ya", "Disponible ara", "Disponibile da subito"),
  contacts: [profile.email, profile.socials.linkedin ?? "", profile.siteUrl]
    .filter(Boolean)
    .map((link) => link.replace(/^https:\/\/(www\.)?/, "")),
};
