import type { LocalizedList, LocalizedText } from "@/types/content";

/** Compact constructor for a bilingual string. */
export const L = (en: string, es: string): LocalizedText => ({ en, es });
/** Compact constructor for a bilingual list (paragraphs or bullet points). */
export const LL = (en: string[], es: string[]): LocalizedList => {
  if (en.length !== es.length) {
    throw new Error(`Localized list length mismatch: en=${en.length} es=${es.length} → "${en[0]}"`);
  }
  return { en, es };
};
