import en, { type UIDictionary } from "./en";
import es from "./es";
import { defaultLocale, isLocale, type Locale } from "./config";
import type { LocalizedText } from "@/types/content";

export * from "./config";
export type { UIDictionary };

const dictionaries: Record<Locale, UIDictionary> = { en, es };

export function getDictionary(locale: Locale): UIDictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

/** Pick the value for `locale` from a localized field, falling back to the default locale. */
export function pickLocale<T>(value: Partial<Record<Locale, T>>, locale: Locale): T {
  return (value[locale] ?? value[defaultLocale]) as T;
}

export function t(value: LocalizedText, locale: Locale): string {
  return pickLocale(value, locale);
}

/** Build a locale-prefixed path. `href("/health-library", "es")` → "/es/health-library". */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/** Swap the locale segment of a pathname, preserving the rest of the path. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const segments = pathname.split("/");
  // segments[0] is "" (leading slash); segments[1] is the current locale
  if (segments.length > 1 && isLocale(segments[1])) {
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  }
  return localePath(target, pathname);
}

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "es" ? "es-US" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
