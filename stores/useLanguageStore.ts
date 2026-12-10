import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Language } from "@/lib/i18n";
import { safeStateStorage } from "@/lib/storage";

interface LanguageState {
  // null until the visitor picks one; until then the browser language is used.
  chosen: Language | null;
  setLanguage: (language: Language) => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      chosen: null,
      setLanguage: (language) => set({ chosen: language }),
    }),
    {
      name: "samos-language",
      storage: createJSONStorage(() => safeStateStorage("local")),
    },
  ),
);
