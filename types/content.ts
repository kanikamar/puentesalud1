import type { Locale } from "@/lib/translations/config";

/** A string available in every supported locale. */
export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, string[]>;

export type ReviewStatus =
  /** Drafted from cited sources; not yet reviewed by clinicians or medical linguists. */
  | "sample-pending-review"
  /** Reviewed by a licensed clinician for medical accuracy. */
  | "medically-reviewed"
  /** Reviewed by a clinician AND a qualified medical translator/linguist. */
  | "fully-reviewed";

export interface Reference {
  /** Publishing organization, e.g. "CDC", "NIH / NHLBI", "MedlinePlus". */
  organization: string;
  title: string;
  url: string;
  /** Language of the linked resource. */
  language: Locale;
}

export interface Governance {
  publishedAt: string; // ISO date
  lastReviewedAt: string; // ISO date of the last editorial/source check
  reviewStatus: ReviewStatus;
}

export const articleCategories = [
  "cardiovascular",
  "diabetes-metabolic",
  "nutrition",
  "mental-health",
  "infectious-diseases",
  "reproductive-health",
  "preventive-medicine",
  "neurological-health",
  "general-medicine",
] as const;
export type ArticleCategory = (typeof articleCategories)[number];

export type VisualAidId =
  | "blood-pressure-reading"
  | "a1c-ranges"
  | "healthy-plate"
  | "stroke-signs"
  | "handwashing-steps"
  | "key-points";

export interface Article extends Governance {
  slug: string;
  category: ArticleCategory;
  title: LocalizedText;
  summary: LocalizedText;
  plainLanguage: LocalizedList; // paragraphs
  clinicalDefinition: LocalizedText;
  whyItMatters: LocalizedList; // bullet points
  misconceptions: { myth: LocalizedText; fact: LocalizedText }[];
  visualAid: VisualAidId;
  keyPoints: LocalizedList;
  /** Locales in which a full version is available. */
  languages: Locale[];
  featured?: boolean;
  readingMinutes: number;
  relatedTerms: string[]; // dictionary slugs
  references: Reference[];
}

export const termCategories = [
  "cardiovascular",
  "diabetes-metabolic",
  "anatomy",
  "symptoms",
  "infectious-diseases",
  "mental-health",
  "reproductive-health",
  "neurological-health",
  "medications",
  "healthcare-system",
  "preventive-care",
] as const;
export type TermCategory = (typeof termCategories)[number];

export interface MedicalTerm {
  slug: string;
  termEn: string;
  termEs: string;
  /** Pronunciation help for the Spanish term, written for English speakers. */
  pronunciationEs?: string;
  /** Pronunciation help for the English term, written for Spanish speakers. */
  pronunciationEn?: string;
  definition: LocalizedText;
  clinicalContext: LocalizedText;
  category: TermCategory;
  relatedTerms: string[];
  regionalNotes?: LocalizedText;
  references: Reference[];
}

export interface GuideStep {
  title: LocalizedText;
  body: LocalizedText;
}

export interface NavigationGuide extends Governance {
  slug: string;
  icon: string; // lucide icon key, resolved in components/shared/icon.tsx
  title: LocalizedText;
  summary: LocalizedText;
  steps: GuideStep[];
  terms: string[]; // dictionary slugs
  tips?: LocalizedList;
  references: Reference[];
}

export interface ResearchSummary extends Governance {
  slug: string;
  topic: DisparityTopic;
  title: LocalizedText;
  plainSummary: LocalizedText;
  researchQuestion: LocalizedText;
  studyDesign: LocalizedText;
  findings: LocalizedList;
  limitations: LocalizedList;
  implications: LocalizedList;
  /** What this study can and cannot tell us about cause and effect. */
  causalityNote: LocalizedText;
  citation: Reference & { authors: string; journal: string; year: number; doi?: string };
}

export const disparityTopics = [
  "food-insecurity",
  "chronic-disease",
  "healthcare-access",
  "language-barriers",
  "socioeconomic",
  "social-determinants",
] as const;
export type DisparityTopic = (typeof disparityTopics)[number];

export interface DatasetPoint {
  label: LocalizedText;
  value: number;
  group?: string; // filter key, e.g. "sex", "race-ethnicity"
}

export interface Dataset {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  chart: "bar" | "line";
  unit: "%";
  /** Optional filter groups (e.g. by age, by sex). */
  groups?: { id: string; label: LocalizedText }[];
  points: DatasetPoint[];
  population: LocalizedText;
  variables: LocalizedText;
  methodology: LocalizedText;
  limitations: LocalizedList;
  source: Reference;
  /**
   * "transcribed-pending-verification": values were transcribed from the cited
   * publication and must be checked against it by a second person before the
   * dataset is marked "verified".
   */
  dataStatus: "verified" | "transcribed-pending-verification";
}

export const resourceCategories = [
  "premed",
  "public-health",
  "volunteer",
  "research",
  "scholarships",
  "internships",
  "college-applications",
  "essays",
  "careers",
] as const;
export type ResourceCategory = (typeof resourceCategories)[number];

export interface StudentResource {
  id: string;
  title: LocalizedText;
  organization: string;
  description: LocalizedText;
  category: ResourceCategory;
  /** Languages the external resource itself is offered in. */
  languages: Locale[];
  url: string;
  /**
   * "verified": links to the official page of the organization that runs it,
   * checked by the editorial team. "submitted": shared by the community,
   * not yet checked.
   */
  verification: "verified" | "submitted";
}

export interface Disparity {
  id: DisparityTopic;
  title: LocalizedText;
  body: LocalizedText;
  references: Reference[];
}
