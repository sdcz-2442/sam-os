import type { Localized } from "@/lib/i18n";

// Everything the Claude app says by itself, in every language.

// The generic answer that gets cut off and erased before the Matrix starts.
// `cutoff` is where it stops streaming.
export const FREE_ANSWER: Localized<{ text: string; cutoff: string }> = {
  en: {
    text: `Here's a simple framework that works for almost anything:

1. Define the outcome. Write down, in one sentence, what "done" looks like.
2. Break it down. Split the work into steps you can finish in under an hour.
3. Start with the smallest step. Momentum beats motivation.
4. Review and adjust. After each step, ask what you learned and what to change.`,
    cutoff: "Momentum",
  },
  de: {
    text: `Hier ist ein einfaches Vorgehen, das fast immer funktioniert:

1. Ziel definieren. Schreib in einem Satz auf, wie "fertig" aussieht.
2. Aufteilen. Zerlege die Arbeit in Schritte, die du in unter einer Stunde schaffst.
3. Mit dem kleinsten Schritt beginnen. Schwung schlägt Motivation.
4. Prüfen und anpassen. Frag dich nach jedem Schritt, was du gelernt hast und was du ändern willst.`,
    cutoff: "Schwung",
  },
  es: {
    text: `Aquí tienes un método sencillo que funciona para casi todo:

1. Define el resultado. Escribe en una frase cómo es "terminado".
2. Divídelo. Separa el trabajo en pasos que puedas acabar en menos de una hora.
3. Empieza por el paso más pequeño. La inercia gana a la motivación.
4. Revisa y ajusta. Después de cada paso, pregúntate qué has aprendido y qué cambiarías.`,
    cutoff: "La inercia",
  },
  ca: {
    text: `Aquí tens un mètode senzill que funciona per a gairebé tot:

1. Defineix el resultat. Escriu en una frase com és "acabat".
2. Divideix-ho. Separa la feina en passos que puguis acabar en menys d'una hora.
3. Comença pel pas més petit. La inèrcia guanya a la motivació.
4. Revisa i ajusta. Després de cada pas, pregunta't què has après i què canviaries.`,
    cutoff: "La inèrcia",
  },
  it: {
    text: `Ecco un metodo semplice che funziona per quasi tutto:

1. Definisci il risultato. Scrivi in una frase che aspetto ha "finito".
2. Suddividi. Dividi il lavoro in passi che puoi completare in meno di un'ora.
3. Parti dal passo più piccolo. Lo slancio batte la motivazione.
4. Rivedi e correggi. Dopo ogni passo, chiediti cosa hai imparato e cosa cambiare.`,
    cutoff: "Lo slancio",
  },
};

// The film's lines, as the dubbed versions say them. The last one appears at once.
export const MATRIX_LINES: Localized<string[]> = {
  en: ["Wake up, Neo...", "The Matrix has you...", "Follow the white rabbit.", "Knock, knock, Neo."],
  de: ["Wach auf, Neo...", "Die Matrix hat dich...", "Folge dem weissen Kaninchen.", "Klopf, klopf, Neo."],
  es: ["Despierta, Neo...", "La Matrix te tiene...", "Sigue al conejo blanco.", "Toc, toc, Neo."],
  ca: ["Desperta, Neo...", "La Matrix et té...", "Segueix el conill blanc.", "Toc, toc, Neo."],
  it: ["Svegliati, Neo...", "Matrix ti possiede...", "Segui il coniglio bianco.", "Toc toc, Neo."],
};

export const GREETING_REPLY: Localized = {
  en: "Hi! I'm Sam's assistant. Pick a question below, or open Notes to meet her.",
  de: "Hallo! Ich bin Sams Assistent. Wähl unten eine Frage oder öffne Notizen, um sie kennenzulernen.",
  es: "¡Hola! Soy el asistente de Sam. Elige una pregunta abajo o abre Notas para conocerla.",
  ca: "Hola! Sóc l'assistent de la Sam. Tria una pregunta a sota o obre Notes per conèixer-la.",
  it: "Ciao! Sono l'assistente di Sam. Scegli una domanda qui sotto o apri Note per conoscerla.",
};

export const AGENT_REPLY: Localized = {
  en: "Yes, I am.",
  de: "Ja, bin ich.",
  es: "Sí, lo soy.",
  ca: "Sí, ho sóc.",
  it: "Sì, lo sono.",
};

// The words that rotate while Claude "thinks".
export const THINKING_WORDS: Localized<string[]> = {
  en: ["Pondering", "Flippering", "Basking on the ice floe", "Consulting Lily", "Sealing the deal", "Noodling", "Herding capybaras", "Splashing", "Clauding", "Synthesizing"],
  de: ["Grüble", "Schlage mit den Flossen", "Sonne mich auf der Eisscholle", "Frage Lily", "Besiegle den Deal", "Tüftle", "Treibe Capybaras zusammen", "Plansche", "Sortiere Gedanken", "Fasse zusammen"],
  es: ["Pensando", "Aleteando", "Tomando el sol sobre el hielo", "Consultando a Lily", "Cerrando el trato", "Dándole vueltas", "Pastoreando capibaras", "Chapoteando", "Ordenando ideas", "Sintetizando"],
  ca: ["Pensant", "Aletejant", "Prenent el sol sobre el gel", "Consultant la Lily", "Tancant el tracte", "Donant-hi voltes", "Pasturant capibares", "Xipollejant", "Ordenant idees", "Sintetitzant"],
  it: ["Riflettendo", "Sbattendo le pinne", "Prendendo il sole sul ghiaccio", "Consultando Lily", "Chiudendo l'affare", "Rimuginando", "Radunando capibara", "Sguazzando", "Riordinando le idee", "Sintetizzando"],
};

export const DISCLAIMER: Localized = {
  en: "Claude can make mistakes. Please double-check responses.",
  de: "Claude kann Fehler machen. Bitte überprüfe die Antworten.",
  es: "Claude puede cometer errores. Verifica las respuestas.",
  ca: "Claude pot cometre errors. Verifica les respostes.",
  it: "Claude può commettere errori. Verifica le risposte.",
};

export const WAKE_UP: Localized<{ key: string; tap: string }> = {
  en: { key: "press enter to wake up again", tap: "tap to wake up again" },
  de: { key: "Enter drücken, um wieder aufzuwachen", tap: "tippen, um wieder aufzuwachen" },
  es: { key: "pulsa enter para despertar otra vez", tap: "toca para despertar otra vez" },
  ca: { key: "prem enter per tornar a despertar", tap: "toca per tornar a despertar" },
  it: { key: "premi invio per svegliarti di nuovo", tap: "tocca per svegliarti di nuovo" },
};
