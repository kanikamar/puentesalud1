/**
 * Content integrity checks — run in CI and before publishing.
 *   npm run validate:content
 * Fails on: duplicate slugs, broken cross-references, missing translations,
 * non-HTTPS references, articles without references, review dates before
 * publication dates.
 */
import { articles } from "../content/articles";
import { medicalTerms } from "../content/dictionary";
import { guides } from "../content/guides";
import { researchSummaries } from "../content/research/summaries";
import { datasets } from "../content/research/datasets";
import { studentResources } from "../content/resources";
import { locales } from "../lib/translations/config";
import type { Reference } from "../types/content";
import { isDeepStrictEqual } from "node:util";
import * as M from "../lib/supabase/mappers";

const errors: string[] = [];
const err = (m: string) => errors.push(m);

function dupes(kind: string, ids: string[]) {
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) err(`${kind}: duplicate id "${id}"`);
    seen.add(id);
  }
}
dupes("article", articles.map((a) => a.slug));
dupes("term", medicalTerms.map((t) => t.slug));
dupes("guide", guides.map((g) => g.slug));
dupes("research", researchSummaries.map((r) => r.slug));
dupes("resource", studentResources.map((r) => r.id));

const termSlugs = new Set(medicalTerms.map((t) => t.slug));
const checkRefs = (where: string, refs: Reference[]) => {
  if (refs.length === 0) err(`${where}: no references`);
  for (const r of refs) if (!r.url.startsWith("https://")) err(`${where}: non-HTTPS reference ${r.url}`);
};

/** Walk any object and flag localized fields that are missing or empty for a locale. */
function checkLocalized(where: string, value: unknown, path = "") {
  if (Array.isArray(value)) return value.forEach((v, i) => checkLocalized(where, v, `${path}[${i}]`));
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    const keys = Object.keys(obj);
    if (keys.includes("en") && keys.includes("es") && keys.every((k) => (locales as readonly string[]).includes(k))) {
      for (const l of locales) {
        const v = obj[l];
        const empty = v === undefined || v === "" || (Array.isArray(v) && v.length === 0);
        if (empty) err(`${where}${path}: missing "${l}" translation`);
      }
      if (Array.isArray(obj.en) && Array.isArray(obj.es) && obj.en.length !== obj.es.length)
        err(`${where}${path}: en/es list lengths differ`);
      return;
    }
    for (const k of keys) checkLocalized(where, obj[k], `${path}.${k}`);
  }
}

for (const a of articles) {
  const w = `article "${a.slug}"`;
  checkLocalized(w, a);
  checkRefs(w, a.references);
  if (a.lastReviewedAt < a.publishedAt) err(`${w}: last review before publication`);
  for (const t of a.relatedTerms) if (!termSlugs.has(t)) err(`${w}: unknown related term "${t}"`);
}
for (const t of medicalTerms) {
  const w = `term "${t.slug}"`;
  checkLocalized(w, t);
  checkRefs(w, t.references);
  for (const r of t.relatedTerms) if (!termSlugs.has(r)) err(`${w}: unknown related term "${r}"`);
  if (t.relatedTerms.includes(t.slug)) err(`${w}: relates to itself`);
}
for (const g of guides) {
  const w = `guide "${g.slug}"`;
  checkLocalized(w, g);
  checkRefs(w, g.references);
  for (const r of g.terms) if (!termSlugs.has(r)) err(`${w}: unknown term "${r}"`);
}
for (const r of researchSummaries) {
  checkLocalized(`research "${r.slug}"`, r);
  checkRefs(`research "${r.slug}"`, [r.citation]);
}
for (const d of datasets) {
  checkLocalized(`dataset "${d.id}"`, d);
  checkRefs(`dataset "${d.id}"`, [d.source]);
  for (const p of d.points) {
    if (d.unit === "%" && (p.value < 0 || p.value > 100)) err(`dataset "${d.id}": value out of range ${p.value}`);
    if (d.groups && !d.groups.some((g) => g.id === p.group)) err(`dataset "${d.id}": point with unknown group "${p.group}"`);
  }
}
for (const r of studentResources) {
  checkLocalized(`resource "${r.id}"`, r);
  if (!r.url.startsWith("https://")) err(`resource "${r.id}": non-HTTPS url`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} content problem(s):\n` + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log(
  `✓ Content valid: ${articles.length} articles, ${medicalTerms.length} terms, ${guides.length} guides, ` +
    `${researchSummaries.length} research summaries, ${datasets.length} datasets, ${studentResources.length} resources`,
);

// Round-trip check: content → database row → content must be lossless, so the
// Supabase path renders exactly what the local content path renders.
const strip = <T>(x: T): T => JSON.parse(JSON.stringify(x));
const roundTrip: [string, unknown, unknown][] = [
  ...articles.map((a) => [`article ${a.slug}`, strip({ ...a, featured: !!a.featured }), strip(M.rowToArticle(M.articleToRow(a)))] as [string, unknown, unknown]),
  ...medicalTerms.map((t) => [`term ${t.slug}`, strip(t), strip(M.rowToTerm(M.termToRow(t)))] as [string, unknown, unknown]),
  ...guides.map((g) => [`guide ${g.slug}`, strip(g), strip(M.rowToGuide(M.guideToRow(g)))] as [string, unknown, unknown]),
  ...researchSummaries.map((r) => [`research ${r.slug}`, strip(r), strip(M.rowToResearch(M.researchToRow(r)))] as [string, unknown, unknown]),
  ...studentResources.map((r) => [`resource ${r.id}`, strip(r), strip(M.rowToResource(M.resourceToRow(r)))] as [string, unknown, unknown]),
];
const lossy = roundTrip.filter(([, a, b]) => !isDeepStrictEqual(a, b)).map(([n]) => n);
if (lossy.length) {
  console.error(`✗ Database mapping is lossy for: ${lossy.join(", ")}`);
  process.exit(1);
}
console.log(`✓ Database mappers round-trip losslessly (${roundTrip.length} records)`);
