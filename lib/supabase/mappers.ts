/**
 * Convert between the content types used by the UI and the row shapes stored
 * in Supabase. Used both by the data layer (rows → content) and by the seed
 * generator (content → rows), so the two always stay in sync.
 */
import type {
  Article,
  MedicalTerm,
  NavigationGuide,
  ResearchSummary,
  StudentResource,
  Reference,
} from "@/types/content";

type Json = Record<string, unknown>;

// ---------- Articles ----------
export function articleToRow(a: Article) {
  const content = (l: "en" | "es") => ({
    plainLanguage: a.plainLanguage[l],
    clinicalDefinition: a.clinicalDefinition[l],
    whyItMatters: a.whyItMatters[l],
    misconceptions: a.misconceptions.map((m) => ({ myth: m.myth[l], fact: m.fact[l] })),
    keyPoints: a.keyPoints[l],
  });
  return {
    slug: a.slug,
    category: a.category,
    title_en: a.title.en,
    title_es: a.title.es,
    summary_en: a.summary.en,
    summary_es: a.summary.es,
    content_en: content("en"),
    content_es: content("es"),
    visual_aid: a.visualAid,
    languages: a.languages,
    featured: !!a.featured,
    reading_minutes: a.readingMinutes,
    related_terms: a.relatedTerms,
    references: a.references,
    publication_date: a.publishedAt,
    last_reviewed: a.lastReviewedAt,
    review_status: a.reviewStatus,
    status: "published",
  };
}
export type ArticleRow = ReturnType<typeof articleToRow>;

export function rowToArticle(r: ArticleRow): Article {
  const en = r.content_en as ReturnType<typeof articleToRow>["content_en"];
  const es = r.content_es as typeof en;
  return {
    slug: r.slug,
    category: r.category,
    title: { en: r.title_en, es: r.title_es },
    summary: { en: r.summary_en, es: r.summary_es },
    plainLanguage: { en: en.plainLanguage, es: es.plainLanguage },
    clinicalDefinition: { en: en.clinicalDefinition, es: es.clinicalDefinition },
    whyItMatters: { en: en.whyItMatters, es: es.whyItMatters },
    misconceptions: en.misconceptions.map((m, i) => ({
      myth: { en: m.myth, es: es.misconceptions[i]?.myth ?? m.myth },
      fact: { en: m.fact, es: es.misconceptions[i]?.fact ?? m.fact },
    })),
    keyPoints: { en: en.keyPoints, es: es.keyPoints },
    visualAid: r.visual_aid,
    languages: r.languages,
    featured: r.featured,
    readingMinutes: r.reading_minutes,
    relatedTerms: r.related_terms ?? [],
    references: (r.references ?? []) as Reference[],
    publishedAt: r.publication_date,
    lastReviewedAt: r.last_reviewed,
    reviewStatus: r.review_status,
  };
}

// ---------- Medical terms ----------
export function termToRow(t: MedicalTerm) {
  return {
    slug: t.slug,
    term_en: t.termEn,
    term_es: t.termEs,
    pronunciation_en: t.pronunciationEn ?? null,
    pronunciation_es: t.pronunciationEs ?? null,
    definition_en: t.definition.en,
    definition_es: t.definition.es,
    clinical_context_en: t.clinicalContext.en,
    clinical_context_es: t.clinicalContext.es,
    regional_notes_en: t.regionalNotes?.en ?? null,
    regional_notes_es: t.regionalNotes?.es ?? null,
    category: t.category,
    related_terms: t.relatedTerms,
    references: t.references,
    status: "published",
  };
}
export type TermRow = ReturnType<typeof termToRow>;

export function rowToTerm(r: TermRow): MedicalTerm {
  return {
    slug: r.slug,
    termEn: r.term_en,
    termEs: r.term_es,
    pronunciationEn: r.pronunciation_en ?? undefined,
    pronunciationEs: r.pronunciation_es ?? undefined,
    definition: { en: r.definition_en, es: r.definition_es },
    clinicalContext: { en: r.clinical_context_en, es: r.clinical_context_es },
    regionalNotes:
      r.regional_notes_en && r.regional_notes_es ? { en: r.regional_notes_en, es: r.regional_notes_es } : undefined,
    category: r.category,
    relatedTerms: r.related_terms ?? [],
    references: (r.references ?? []) as Reference[],
  };
}

// ---------- Navigation guides ----------
export function guideToRow(g: NavigationGuide) {
  const content = (l: "en" | "es") => ({
    steps: g.steps.map((s) => ({ title: s.title[l], body: s.body[l] })),
    tips: g.tips?.[l] ?? [],
  });
  return {
    slug: g.slug,
    icon: g.icon,
    title_en: g.title.en,
    title_es: g.title.es,
    summary_en: g.summary.en,
    summary_es: g.summary.es,
    content_en: content("en"),
    content_es: content("es"),
    related_terms: g.terms,
    references: g.references,
    publication_date: g.publishedAt,
    last_reviewed: g.lastReviewedAt,
    review_status: g.reviewStatus,
    status: "published",
  };
}
export type GuideRow = ReturnType<typeof guideToRow>;

export function rowToGuide(r: GuideRow): NavigationGuide {
  const en = r.content_en as ReturnType<typeof guideToRow>["content_en"];
  const es = r.content_es as typeof en;
  return {
    slug: r.slug,
    icon: r.icon,
    title: { en: r.title_en, es: r.title_es },
    summary: { en: r.summary_en, es: r.summary_es },
    steps: en.steps.map((s, i) => ({
      title: { en: s.title, es: es.steps[i]?.title ?? s.title },
      body: { en: s.body, es: es.steps[i]?.body ?? s.body },
    })),
    tips: en.tips.length ? { en: en.tips, es: es.tips } : undefined,
    terms: r.related_terms ?? [],
    references: (r.references ?? []) as Reference[],
    publishedAt: r.publication_date,
    lastReviewedAt: r.last_reviewed,
    reviewStatus: r.review_status,
  };
}

// ---------- Research ----------
export function researchToRow(s: ResearchSummary) {
  const content = (l: "en" | "es") => ({
    plainSummary: s.plainSummary[l],
    findings: s.findings[l],
    implications: s.implications[l],
    causalityNote: s.causalityNote[l],
  });
  return {
    slug: s.slug,
    topic: s.topic,
    title_en: s.title.en,
    title_es: s.title.es,
    research_question_en: s.researchQuestion.en,
    research_question_es: s.researchQuestion.es,
    methodology_en: s.studyDesign.en,
    methodology_es: s.studyDesign.es,
    limitations_en: s.limitations.en,
    limitations_es: s.limitations.es,
    content_en: content("en"),
    content_es: content("es"),
    dataset: null as string | null,
    references: [s.citation],
    publication_date: s.publishedAt,
    last_reviewed: s.lastReviewedAt,
    review_status: s.reviewStatus,
    status: "published",
  };
}
export type ResearchRow = ReturnType<typeof researchToRow>;

export function rowToResearch(r: ResearchRow): ResearchSummary {
  const en = r.content_en as ReturnType<typeof researchToRow>["content_en"];
  const es = r.content_es as typeof en;
  return {
    slug: r.slug,
    topic: r.topic,
    title: { en: r.title_en, es: r.title_es },
    plainSummary: { en: en.plainSummary, es: es.plainSummary },
    researchQuestion: { en: r.research_question_en, es: r.research_question_es },
    studyDesign: { en: r.methodology_en, es: r.methodology_es },
    findings: { en: en.findings, es: es.findings },
    limitations: { en: r.limitations_en, es: r.limitations_es },
    implications: { en: en.implications, es: es.implications },
    causalityNote: { en: en.causalityNote, es: es.causalityNote },
    citation: (r.references as unknown as ResearchSummary["citation"][])[0],
    publishedAt: r.publication_date,
    lastReviewedAt: r.last_reviewed,
    reviewStatus: r.review_status,
  };
}

// ---------- Student resources ----------
export function resourceToRow(r: StudentResource) {
  return {
    slug: r.id,
    title_en: r.title.en,
    title_es: r.title.es,
    organization: r.organization,
    description_en: r.description.en,
    description_es: r.description.es,
    category: r.category,
    language: r.languages,
    external_url: r.url,
    verification_status: r.verification,
    status: "published",
  };
}
export type ResourceRow = ReturnType<typeof resourceToRow>;

export function rowToResource(r: ResourceRow): StudentResource {
  return {
    id: r.slug,
    title: { en: r.title_en, es: r.title_es },
    organization: r.organization,
    description: { en: r.description_en, es: r.description_es },
    category: r.category,
    languages: r.language,
    url: r.external_url,
    verification: r.verification_status,
  };
}

export type { Json };
