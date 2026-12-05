"use client";

import { useSyncExternalStore } from "react";
import { DATE_LOCALE, DEFAULT_LANGUAGE, detectLanguage, HTML_LANG, type Language } from "@/lib/i18n";
import { useLanguageStore } from "@/stores/useLanguageStore";
import type { ProjectType } from "@/content";

export type OsLanguage = Language;

// Every language switcher (menu bar, Settings, Control Center, Terminal) lists these.
// Names follow macOS and iOS: the language in itself, with the region in brackets.
export const LANGUAGE_OPTIONS: ReadonlyArray<{
  id: Language;
  code: string;
  native: string;
  // Language and region, for the name in the visitor's current language.
  locale: string;
  // "Language" written in that language, for titles while it is active.
  title: string;
}> = [
  { id: "de", code: "DE", native: "Deutsch (Schweiz)", locale: "de-CH", title: "Sprache" },
  { id: "en", code: "EN", native: "English (UK)", locale: "en-GB", title: "Language" },
  { id: "es", code: "ES", native: "Español (España)", locale: "es-ES", title: "Idioma" },
  { id: "ca", code: "CA", native: "Català (Espanya)", locale: "ca-ES", title: "Idioma" },
  { id: "it", code: "IT", native: "Italiano (Italia)", locale: "it-IT", title: "Lingua" },
];

// "German (Switzerland)" in the visitor's language, like the second line in
// macOS Language & Region.
export const languageNameIn = (locale: string, viewer: OsLanguage) => {
  try {
    return new Intl.DisplayNames([HTML_LANG[viewer]], { type: "language", languageDisplay: "standard" }).of(locale) ?? locale;
  } catch {
    return locale;
  }
};

export const languageOption = (language: Language) =>
  LANGUAGE_OPTIONS.find((option) => option.id === language) ?? LANGUAGE_OPTIONS[0];

const subscribeNever = () => () => {};

// The static HTML is German. After hydration the language is the one the visitor
// picked, or else the first browser language we offer.
export const useOsLanguage = (): OsLanguage => {
  const chosen = useLanguageStore((state) => state.chosen);
  const isHydrated = useSyncExternalStore(subscribeNever, () => true, () => false);
  if (!isHydrated) return DEFAULT_LANGUAGE;
  return chosen ?? detectLanguage(navigator.languages);
};

// App names as macOS shows them in each language. Brand names stay as they are.
const APP_NAMES: Record<Exclude<OsLanguage, "en">, Record<string, string>> = {
  de: {
    notes: "Notizen",
    photos: "Fotos",
    "activity-monitor": "Aktivitätsanzeige",
    settings: "Systemeinstellungen",
    weather: "Wetter",
    trash: "Papierkorb",
    reminders: "Erinnerungen",
  },
  es: {
    notes: "Notas",
    photos: "Fotos",
    "activity-monitor": "Monitor de Actividad",
    settings: "Ajustes del Sistema",
    weather: "Tiempo",
    trash: "Papelera",
    reminders: "Recordatorios",
  },
  ca: {
    notes: "Notes",
    photos: "Fotos",
    "activity-monitor": "Monitor d'Activitat",
    settings: "Configuració del Sistema",
    weather: "Temps",
    trash: "Paperera",
    reminders: "Recordatoris",
  },
  it: {
    notes: "Note",
    photos: "Foto",
    "activity-monitor": "Monitoraggio Attività",
    settings: "Impostazioni di Sistema",
    weather: "Meteo",
    trash: "Cestino",
    reminders: "Promemoria",
  },
};

export const appName = (id: string, name: string, language: OsLanguage) =>
  language === "en" ? name : (APP_NAMES[language][id] ?? name);

const CHROME = {
  en: {
    file: "File",
    edit: "Edit",
    view: "View",
    window: "Window",
    help: "Help",
    projects: "Projects",
    certifications: "Certificates",
    certificationsShort: "Certificates",
    references: "References",
    aboutMe: "About me",
    watchFirst: "Watch this first",
    introInSecret: "The video you should see",
    secret: "Don't Open",
    newMessage: "New Message",
    trash: "Trash",
    trashEmpty: "Trash is Empty",
    trashHint: "Nothing to see here.",
    aboutThisMac: "About This Mac",
    systemSettings: "System Settings",
    items: (count: number) => `${count} ${count === 1 ? "item" : "items"}`,
    close: "Close",
  },
  de: {
    file: "Ablage",
    edit: "Bearbeiten",
    view: "Darstellung",
    window: "Fenster",
    help: "Hilfe",
    projects: "Projekte",
    certifications: "Zertifikate",
    certificationsShort: "Zertifikate",
    references: "Referenzen",
    aboutMe: "Über mich",
    watchFirst: "Zuerst ansehen",
    introInSecret: "Das Video, das du sehen solltest",
    secret: "Nicht öffnen",
    newMessage: "Neue E-Mail",
    trash: "Papierkorb",
    trashEmpty: "Der Papierkorb ist leer",
    trashHint: "Hier gibt es nichts zu sehen.",
    aboutThisMac: "Über diesen Mac",
    systemSettings: "Systemeinstellungen",
    items: (count: number) => `${count} ${count === 1 ? "Objekt" : "Objekte"}`,
    close: "Schliessen",
  },
  es: {
    file: "Archivo",
    edit: "Edición",
    view: "Visualización",
    window: "Ventana",
    help: "Ayuda",
    projects: "Proyectos",
    certifications: "Certificados",
    certificationsShort: "Certificados",
    references: "Referencias",
    aboutMe: "Sobre mí",
    watchFirst: "Míralo primero",
    introInSecret: "El vídeo que deberías ver",
    secret: "No abrir",
    newMessage: "Nuevo mensaje",
    trash: "Papelera",
    trashEmpty: "La Papelera está vacía",
    trashHint: "Aquí no hay nada que ver.",
    aboutThisMac: "Acerca de este Mac",
    systemSettings: "Ajustes del Sistema",
    items: (count: number) => `${count} ${count === 1 ? "elemento" : "elementos"}`,
    close: "Cerrar",
  },
  ca: {
    file: "Arxiu",
    edit: "Edició",
    view: "Visualització",
    window: "Finestra",
    help: "Ajuda",
    projects: "Projectes",
    certifications: "Certificats",
    certificationsShort: "Certificats",
    references: "Referències",
    aboutMe: "Sobre mi",
    watchFirst: "Mira-ho primer",
    introInSecret: "El vídeo que hauries de veure",
    secret: "No obrir",
    newMessage: "Missatge nou",
    trash: "Paperera",
    trashEmpty: "La Paperera és buida",
    trashHint: "Aquí no hi ha res a veure.",
    aboutThisMac: "Quant a aquest Mac",
    systemSettings: "Configuració del Sistema",
    items: (count: number) => `${count} ${count === 1 ? "element" : "elements"}`,
    close: "Tancar",
  },
  it: {
    file: "File",
    edit: "Modifica",
    view: "Vista",
    window: "Finestra",
    help: "Aiuto",
    projects: "Progetti",
    certifications: "Certificati",
    certificationsShort: "Certificati",
    references: "Referenze",
    aboutMe: "Chi sono",
    watchFirst: "Guarda prima questo",
    introInSecret: "Il video che dovresti vedere",
    secret: "Non aprire",
    newMessage: "Nuovo messaggio",
    trash: "Cestino",
    trashEmpty: "Il Cestino è vuoto",
    trashHint: "Qui non c'è niente da vedere.",
    aboutThisMac: "Informazioni su questo Mac",
    systemSettings: "Impostazioni di Sistema",
    items: (count: number) => `${count} ${count === 1 ? "elemento" : "elementi"}`,
    close: "Chiudi",
  },
} as const;

export type OsChrome = (typeof CHROME)[OsLanguage];

export const useOsChrome = (): OsChrome => CHROME[useOsLanguage()];
export const osChrome = (language: OsLanguage): OsChrome => CHROME[language];

const PROJECT_TYPES: Record<OsLanguage, Record<ProjectType, string>> = {
  en: { professional: "Professional", academic: "Academic", personal: "Personal" },
  de: { professional: "Beruflich", academic: "Studium", personal: "Persönlich" },
  es: { professional: "Profesional", academic: "Académico", personal: "Personal" },
  ca: { professional: "Professional", academic: "Acadèmic", personal: "Personal" },
  it: { professional: "Professionale", academic: "Accademico", personal: "Personale" },
};

export const projectTypeLabel = (type: ProjectType, language: OsLanguage) =>
  PROJECT_TYPES[language][type];

// content/projects stores dates as YYYY-MM.
export const formatProjectDate = (value: string, language: OsLanguage) => {
  const [year, month] = value.split("-").map(Number);
  if (!year || !month) return value;
  return new Date(year, month - 1, 1).toLocaleDateString(DATE_LOCALE[language], {
    month: "long",
    year: "numeric",
  });
};
