import type { Localized } from "./types";

// The Claude app: suggested questions with prepared answers.
// Typing anything else plays the easter eggs instead.
// TODO(sam): review every answer; these are drafts.
export interface ClaudeSuggestion {
  id: string;
  question: Localized;
  answer: Localized;
}

export const claudeSuggestions: ClaudeSuggestion[] = [
  {
    id: "hire",
    question: {
      de: "Warum sollten wir Sam einstellen?",
      en: "Why should we hire Sam?",
      es: "¿Por qué deberíamos contratar a Sam?",
      ca: "Per què hauríem de contractar la Sam?",
      it: "Perché dovremmo assumere Sam?",
    },
    answer: {
      de: "Weil sie das Ganze baut, von der Datenbank bis zum Button, und dabei immer fragt, für wen es ist. Sie erklärt technische Abwägungen in klaren Worten, arbeitet in fünf Sprachen und liefert in kleinen, stetigen Schritten. Dieses Portfolio ist ein gutes Beispiel: als Backlog geplant, Ticket für Ticket gebaut.",
      en: "Because she builds the whole thing, from the database to the button, and she keeps asking who it is for. She explains technical trade offs in plain words, works in five languages and ships in small, steady steps. This portfolio is a good example: planned as a backlog, built ticket by ticket.",
      es: "Porque construye todo, desde la base de datos hasta el botón, y siempre pregunta para quién es. Explica las decisiones técnicas con palabras claras, trabaja en cinco idiomas y entrega en pasos pequeños y constantes. Este portfolio es un buen ejemplo: planificado como un backlog y construido ticket a ticket.",
      ca: "Perquè construeix tot el producte, des de la base de dades fins al botó, i sempre pregunta per a qui és. Explica les decisions tècniques amb paraules clares, treballa en cinc idiomes i lliura en passos petits i constants. Aquest portfoli n'és un bon exemple: planificat com un backlog i construït tiquet a tiquet.",
      it: "Perché costruisce tutto, dal database al pulsante, e chiede sempre per chi è. Spiega le scelte tecniche con parole semplici, lavora in cinque lingue e consegna a piccoli passi costanti. Questo portfolio ne è un buon esempio: pianificato come un backlog e costruito ticket dopo ticket.",
    },
  },
  {
    id: "role",
    question: {
      de: "Entwicklerin oder Technical Product Owner?",
      en: "Developer or Technical Product Owner?",
      es: "¿Desarrolladora o Technical Product Owner?",
      ca: "Desenvolupadora o Technical Product Owner?",
      it: "Sviluppatrice o Technical Product Owner?",
    },
    answer: {
      de: "Beides, und genau darum geht es. Als Entwicklerin bringt sie Produktgespür mit: Sie hinterfragt Anforderungen, bevor sie Code schreibt. Als Technical Product Owner bringt sie echte technische Tiefe mit: Sie weiss, was eine Story kostet und warum.",
      en: "Both, and that is the point. As a developer she brings product sense: she questions requirements before writing code. As a Technical Product Owner she brings real engineering depth: she knows what a story costs and why.",
      es: "Las dos cosas, y esa es la idea. Como desarrolladora aporta visión de producto: cuestiona los requisitos antes de escribir código. Como Technical Product Owner aporta profundidad técnica real: sabe lo que cuesta una historia y por qué.",
      ca: "Les dues coses, i aquesta és la gràcia. Com a desenvolupadora aporta visió de producte: qüestiona els requisits abans d'escriure codi. Com a Technical Product Owner aporta profunditat tècnica real: sap què costa una història i per què.",
      it: "Entrambe le cose, ed è proprio questo il punto. Come sviluppatrice porta sensibilità di prodotto: mette in discussione i requisiti prima di scrivere codice. Come Technical Product Owner porta vera profondità tecnica: sa quanto costa una storia e perché.",
    },
  },
  {
    id: "teamwork",
    question: {
      de: "Wie arbeitet man mit Sam?",
      en: "What is Sam like to work with?",
      es: "¿Cómo es trabajar con Sam?",
      ca: "Com és treballar amb la Sam?",
      it: "Com'è lavorare con Sam?",
    },
    answer: {
      de: "Ruhig, neugierig und direkt. Sie zieht ein kurzes Gespräch einem langen Ticketverlauf vor, hält Dinge schriftlich fest, damit das Team nicht von ihrem Gedächtnis abhängt, und freut sich, wenn die Nutzerinnen und Nutzer zufrieden sind. Lily, ihr Hund, sagt, sie sei auch sehr gut in Pausen.",
      en: "Calm, curious and direct. She prefers a quick conversation to a long ticket thread, writes things down so the team does not depend on her memory, and celebrates when users are happy. Lily, her dog, says she is also very good at breaks.",
      es: "Tranquila, curiosa y directa. Prefiere una conversación rápida a un hilo eterno de tickets, deja las cosas por escrito para que el equipo no dependa de su memoria y lo celebra cuando los usuarios están contentos. Lily, su perra, dice que también es muy buena haciendo pausas.",
      ca: "Tranquil·la, curiosa i directa. Prefereix una conversa ràpida a un fil inacabable de tiquets, deixa les coses per escrit perquè l'equip no depengui de la seva memòria i ho celebra quan els usuaris estan contents. La Lily, la seva gossa, diu que també és molt bona fent pauses.",
      it: "Calma, curiosa e diretta. Preferisce una conversazione veloce a un lungo thread di ticket, mette le cose per iscritto perché il team non dipenda dalla sua memoria e festeggia quando gli utenti sono contenti. Lily, la sua cagnolina, dice che è bravissima anche nelle pause.",
    },
  },
  {
    id: "seal",
    question: {
      de: "Was hat es mit der Robbe auf sich?",
      en: "Tell me about the seal.",
      es: "Háblame de la foca.",
      ca: "Parla'm de la foca.",
      it: "Parlami della foca.",
    },
    answer: {
      de: "Die Robbe ist das Maskottchen von SamOS. Robben dösen auf Eisschollen, arbeiten in kaltem Wasser und bleiben unter Druck gelassen. Für Sam ein solides Karrieremodell. Tipp im Terminal einfach seal ein.",
      en: "The seal is the SamOS mascot. Seals nap on ice floes, work in cold water and stay relaxed under pressure, which Sam considers a solid career model. Try typing seal in Terminal.",
      es: "La foca es la mascota de SamOS. Las focas duermen la siesta sobre el hielo, trabajan en agua fría y mantienen la calma bajo presión, un modelo de carrera muy sólido según Sam. Prueba a escribir seal en Terminal.",
      ca: "La foca és la mascota de SamOS. Les foques fan la migdiada sobre el gel, treballen en aigua freda i mantenen la calma sota pressió, un model de carrera molt sòlid segons la Sam. Prova d'escriure seal al Terminal.",
      it: "La foca è la mascotte di SamOS. Le foche sonnecchiano sui banchi di ghiaccio, lavorano in acqua fredda e restano calme sotto pressione: per Sam un ottimo modello di carriera. Prova a scrivere seal nel Terminal.",
    },
  },
];
