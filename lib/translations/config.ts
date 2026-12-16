/**
 * Central locale configuration. To add a language:
 * 1. Add its code to `locales` and a label to `localeLabels`.
 * 2. Add a UI dictionary file in this folder and register it in `index.ts`.
 * 3. Add the new key to localized content fields (TypeScript will flag gaps
 *    for required fields; `pickLocale` falls back to English otherwise).
 */
export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, { short: string; name: string; htmlLang: string }> = {
  en: { short: "EN", name: "English", htmlLang: "en" },
  es: { short: "ES", name: "Español", htmlLang: "es" },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Cookie that remembers the visitor’s explicit language choice. */
export const LOCALE_COOKIE = "NEXT_LOCALE";
