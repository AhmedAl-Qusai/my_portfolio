import { Locale } from "@/types";
import ar from "@/public/locales/ar.json";
import en from "@/public/locales/en.json";

type TranslationDict = typeof ar;

const translations: Record<Locale, TranslationDict> = { ar, en };

export function getTranslations(locale: Locale) {
  return translations[locale] ?? translations.ar;
}
