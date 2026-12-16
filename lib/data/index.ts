/**
 * Data access layer. Pages call these functions instead of importing content
 * directly, so the source can change (local files ↔ Supabase) without
 * touching UI components.
 *
 * - Without Supabase env vars: serves the version-controlled content in /content.
 * - With Supabase env vars: reads published rows (RLS-protected, anon key) and
 *   falls back to local content if the request fails, so the site never breaks.
 */
import "server-only";
import { cache } from "react";
import { articles as localArticles } from "@/content/articles";
import { medicalTerms as localTerms } from "@/content/dictionary";
import { guides as localGuides } from "@/content/guides";
import { researchSummaries as localResearch } from "@/content/research/summaries";
import { datasets as localDatasets } from "@/content/research/datasets";
import { disparities as localDisparities } from "@/content/research/disparities";
import { studentResources as localResources } from "@/content/resources";
import { getSupabase } from "@/lib/supabase/client";
import {
  rowToArticle,
  rowToGuide,
  rowToResearch,
  rowToResource,
  rowToTerm,
} from "@/lib/supabase/mappers";
import type {
  Article,
  Dataset,
  Disparity,
  MedicalTerm,
  NavigationGuide,
  ResearchSummary,
  StudentResource,
} from "@/types/content";

async function fromSupabase<Row, T>(
  table: string,
  map: (row: Row) => T,
  fallback: T[],
): Promise<T[]> {
  const supabase = getSupabase();
  if (!supabase) return fallback;
  try {
    const { data, error } = await supabase.from(table).select("*").eq("status", "published");
    if (error) throw error;
    if (!data || data.length === 0) return fallback;
    return (data as Row[]).map(map);
  } catch (err) {
    console.error(`[data] Supabase read failed for "${table}", using local content.`, err);
    return fallback;
  }
}

const byDateDesc = <T extends { publishedAt: string }>(a: T, b: T) => b.publishedAt.localeCompare(a.publishedAt);

// ---------- Articles ----------
export const getArticles = cache(async (): Promise<Article[]> => {
  const list = await fromSupabase("articles", rowToArticle, localArticles);
  return [...list].sort(byDateDesc);
});

export async function getArticle(slug: string): Promise<Article | undefined> {
  return (await getArticles()).find((a) => a.slug === slug);
}

/** Related articles: same category first, then articles sharing dictionary terms. */
export async function getRelatedArticles(article: Article, limit = 3): Promise<Article[]> {
  const all = (await getArticles()).filter((a) => a.slug !== article.slug);
  const scored = all.map((a) => {
    const shared = a.relatedTerms.filter((t) => article.relatedTerms.includes(t)).length;
    return { a, s: (a.category === article.category ? 10 : 0) + shared };
  });
  return scored
    .filter((x) => x.s > 0)
    .sort((x, y) => y.s - x.s)
    .slice(0, limit)
    .map((x) => x.a);
}

// ---------- Dictionary ----------
export const getTerms = cache(async (): Promise<MedicalTerm[]> => {
  const list = await fromSupabase("medical_terms", rowToTerm, localTerms);
  return [...list].sort((a, b) => a.termEn.localeCompare(b.termEn, "en"));
});

export async function getTerm(slug: string): Promise<MedicalTerm | undefined> {
  return (await getTerms()).find((t) => t.slug === slug);
}

export async function getTermsBySlugs(slugs: string[]): Promise<MedicalTerm[]> {
  const all = await getTerms();
  return slugs.map((s) => all.find((t) => t.slug === s)).filter((t): t is MedicalTerm => !!t);
}

/** Articles that reference a given dictionary term. */
export async function getArticlesForTerm(slug: string): Promise<Article[]> {
  return (await getArticles()).filter((a) => a.relatedTerms.includes(slug));
}

// ---------- Navigation guides ----------
export const getGuides = cache(async (): Promise<NavigationGuide[]> =>
  fromSupabase("navigation_guides", rowToGuide, localGuides),
);

export async function getGuide(slug: string): Promise<NavigationGuide | undefined> {
  return (await getGuides()).find((g) => g.slug === slug);
}

// ---------- Research ----------
export const getResearchSummaries = cache(async (): Promise<ResearchSummary[]> =>
  fromSupabase("research", rowToResearch, localResearch),
);

export async function getResearchSummary(slug: string): Promise<ResearchSummary | undefined> {
  return (await getResearchSummaries()).find((r) => r.slug === slug);
}

/** Datasets are version-controlled only: every value change goes through code review. */
export async function getDatasets(): Promise<Dataset[]> {
  return localDatasets;
}

export async function getDisparities(): Promise<Disparity[]> {
  return localDisparities;
}

// ---------- Student resources ----------
export const getStudentResources = cache(async (): Promise<StudentResource[]> =>
  fromSupabase("resources", rowToResource, localResources),
);
