"use client";

import { createContext, useContext } from "react";
import { t as translate, type UiStringKey } from "@/data/i18n/uiStrings";

export type Language = "ko" | "en";

export const LANGUAGES: Language[] = ["ko", "en"];
export const LANGUAGE_NAMES: Record<Language, string> = { ko: "한국어", en: "English" };
export const DEFAULT_LANGUAGE: Language = "ko";
// Korean for Korean browsers, English for everyone else, until the learner picks one.
export function languageForBrowser(browserLanguage: string): Language {
  return /^ko\b/i.test(browserLanguage) ? "ko" : "en";
}

export const LANGUAGE_STORAGE_KEY = "dojo-language";

export function isLanguage(value: unknown): value is Language {
  return value === "ko" || value === "en";
}

export function otherLanguage(lang: Language): Language {
  return lang === "ko" ? "en" : "ko";
}

type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
};

export const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANGUAGE,
  setLang: () => {},
  toggleLang: () => {}
});

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

// Returns a translation helper bound to the active language.
export function useT(): (key: UiStringKey) => string {
  const { lang } = useLanguage();
  return (key: UiStringKey) => translate(key, lang);
}

// "내일", "in 3 days": when a scheduled review comes back.
export function formatDue(due: number, now: number, lang: Language): string {
  const days = Math.max(1, Math.ceil((due - now) / (24 * 60 * 60 * 1000)));
  return new Intl.RelativeTimeFormat(lang, { numeric: "auto" }).format(days, "day");
}

// Closed set of track difficulty labels shared across domains.
const LEVEL_LABELS_KO: Record<string, string> = {
  Beginner: "입문",
  Builder: "구축",
  Intermediate: "중급",
  Advanced: "고급",
  Expert: "전문가",
  Expertise: "전문가",
  Foundations: "기초",
  Core: "핵심",
  Practitioner: "실무",
  Mastery: "숙련"
};

export function localizeLevel(level: string, lang: Language): string {
  if (lang === "en") return level;
  return LEVEL_LABELS_KO[level] ?? level;
}
