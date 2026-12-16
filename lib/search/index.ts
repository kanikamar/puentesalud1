import "server-only";
import { getArticles, getGuides, getResearchSummaries, getStudentResources, getTerms } from "@/lib/data";
import { localePath, t, type Locale } from "@/lib/translations";
import { score, tokenize } from "./normalize";

export type SearchResultType = "article" | "term" | "guide" | "research" | "resource";

export interface SearchResult {
  type: SearchResultType;
  title: string;
  /** Secondary title in the other language, if useful (e.g. dictionary terms). */
  alt?: string;
  snippet: string;
  href: string;
  external?: boolean;
  score: number;
}

/**
 * Site-wide search. Always searches BOTH languages, so a Spanish query finds
 * results on the English site and vice versa; results are displayed in the
 * current locale.
 */
export async function searchSite(query: string, locale: Locale): Promise<SearchResult[]> {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];
  const [articles, terms, guides, research, resources] = await Promise.all([
    getArticles(),
    getTerms(),
    getGuides(),
    getResearchSummaries(),
    getStudentResources(),
  ]);

  const results: SearchResult[] = [];
  const push = (r: Omit<SearchResult, "score">, titleBoth: string, body: string) => {
    const s = score(titleBoth, body, tokens);
    if (s > 0) results.push({ ...r, score: s });
  };

  for (const a of articles) {
    push(
      { type: "article", title: t(a.title, locale), snippet: t(a.summary, locale), href: localePath(locale, `/health-library/${a.slug}`) },
      `${a.title.en} ${a.title.es}`,
      [a.summary.en, a.summary.es, ...a.plainLanguage.en, ...a.plainLanguage.es, ...a.keyPoints.en, ...a.keyPoints.es].join(" "),
    );
  }
  for (const term of terms) {
    const [title, alt] = locale === "es" ? [term.termEs, term.termEn] : [term.termEn, term.termEs];
    push(
      { type: "term", title, alt, snippet: t(term.definition, locale), href: localePath(locale, `/medical-dictionary/${term.slug}`) },
      `${term.termEn} ${term.termEs}`,
      [term.definition.en, term.definition.es, term.regionalNotes?.en ?? "", term.regionalNotes?.es ?? ""].join(" "),
    );
  }
  for (const g of guides) {
    push(
      { type: "guide", title: t(g.title, locale), snippet: t(g.summary, locale), href: localePath(locale, `/healthcare-navigation/${g.slug}`) },
      `${g.title.en} ${g.title.es}`,
      [g.summary.en, g.summary.es, ...g.steps.flatMap((s) => [s.title.en, s.title.es, s.body.en, s.body.es])].join(" "),
    );
  }
  for (const r of research) {
    push(
      { type: "research", title: t(r.title, locale), snippet: t(r.plainSummary, locale), href: localePath(locale, `/research/${r.slug}`) },
      `${r.title.en} ${r.title.es}`,
      [r.plainSummary.en, r.plainSummary.es, r.researchQuestion.en, r.researchQuestion.es].join(" "),
    );
  }
  for (const r of resources) {
    push(
      { type: "resource", title: t(r.title, locale), snippet: t(r.description, locale), href: r.url, external: true },
      `${r.title.en} ${r.title.es} ${r.organization}`,
      [r.description.en, r.description.es].join(" "),
    );
  }

  return results.sort((a, b) => b.score - a.score);
}
