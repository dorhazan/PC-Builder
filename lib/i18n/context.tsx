"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { STRINGS, getDir, type Language, type Strings } from "./translations";

type I18nContextValue = {
  lang: Language;
  setLang: (l: Language) => void;
  t: Strings;
};

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = "pcbuilder.lang";

function detectInitial(): Language {
  if (typeof window === "undefined") return "en";
  const stored = localStorage.getItem(STORAGE_KEY) as Language | null;
  if (stored && STRINGS[stored]) return stored;
  const browser = navigator.language.slice(0, 2).toLowerCase();
  if (browser in STRINGS) return browser as Language;
  return "en";
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setLangState(detectInitial());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = lang;
    document.documentElement.dir = getDir(lang);
  }, [lang, hydrated]);

  const setLang = useCallback((l: Language) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, l);
  }, []);

  return (
    <I18nContext.Provider value={{ lang, setLang, t: STRINGS[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
