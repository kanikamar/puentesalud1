"use client";

import { createContext, useContext, type ReactNode } from "react";
import { getDictionary, type Locale, type UIDictionary } from "@/lib/translations";

interface I18nValue {
  locale: Locale;
  dict: UIDictionary;
}

const I18nContext = createContext<I18nValue | null>(null);

/**
 * Makes the current locale and UI dictionary available to client components.
 * The dictionary is resolved on the client from the locale (dictionaries
 * contain helper functions, which cannot be passed from server components).
 */
export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <I18nContext.Provider value={{ locale, dict: getDictionary(locale) }}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside <I18nProvider>");
  return value;
}
