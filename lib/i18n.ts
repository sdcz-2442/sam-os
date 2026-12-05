// The site languages. German (Swiss) is the default.
export const LANGUAGES = ["de", "en", "es", "ca", "it"] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = "de";

// One value per language. TypeScript fails when a language is missing.
export type Localized<T = string> = Record<Language, T>;

// Picks the value for a language.
export const tr = <T>(value: Localized<T>, language: Language): T => value[language];

// Inline copy in components: tx(language, de, en, es, ca, it).
export const tx = <T>(language: Language, de: T, en: T, es: T, ca: T, it: T): T =>
  ({ de, en, es, ca, it })[language];

// BCP 47 tags for <html lang> and hreflang.
export const HTML_LANG: Record<Language, string> = { de: "de-CH", en: "en-GB", es: "es-ES", ca: "ca-ES", it: "it-IT" };

export const DATE_LOCALE: Record<Language, string> = {
  de: "de-CH",
  en: "en-GB",
  es: "es-ES",
  ca: "ca-ES",
  it: "it-IT",
};

export const isLanguage = (value: unknown): value is Language =>
  typeof value === "string" && (LANGUAGES as readonly string[]).includes(value);

// First browser language we offer wins ("ca-ES" -> "ca"), German otherwise.
export const detectLanguage = (preferred: readonly string[] | undefined): Language => {
  for (const tag of preferred ?? []) {
    const code = tag.toLowerCase().split("-")[0];
    if (isLanguage(code)) return code;
  }
  return DEFAULT_LANGUAGE;
};
