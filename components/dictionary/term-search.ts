import type { MedicalTerm } from "@/types/content";
import { normalize, score, tokenize } from "@/lib/search/normalize";

/** Rank terms against a query in EITHER language (accent-insensitive). */
export function searchTerms(terms: MedicalTerm[], query: string): MedicalTerm[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return terms;
  return terms
    .map((term) => ({
      term,
      s: score(
        `${term.termEn} ${term.termEs}`,
        [term.definition.en, term.definition.es, term.regionalNotes?.en ?? "", term.regionalNotes?.es ?? ""].join(" "),
        tokens,
      ),
    }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .map((x) => x.term);
}

/** First letter used for A–Z browsing (accent-folded, so "Ácido" files under A). */
export function initial(text: string): string {
  return normalize(text).charAt(0).toUpperCase();
}
