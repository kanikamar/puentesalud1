/**
 * Check that every external reference URL still resolves. Run during each
 * scheduled content review (needs open internet access):
 *   npx tsx scripts/check-links.ts
 */
import { articles } from "../content/articles";
import { medicalTerms } from "../content/dictionary";
import { guides } from "../content/guides";
import { researchSummaries } from "../content/research/summaries";
import { datasets } from "../content/research/datasets";
import { disparities } from "../content/research/disparities";
import { studentResources } from "../content/resources";

const urls = new Set<string>([
  ...articles.flatMap((a) => a.references.map((r) => r.url)),
  ...medicalTerms.flatMap((t) => t.references.map((r) => r.url)),
  ...guides.flatMap((g) => g.references.map((r) => r.url)),
  ...researchSummaries.map((r) => r.citation.url),
  ...datasets.map((d) => d.source.url),
  ...disparities.flatMap((d) => d.references.map((r) => r.url)),
  ...studentResources.map((r) => r.url),
]);

async function check(url: string): Promise<[string, number | string]> {
  try {
    const res = await fetch(url, { method: "GET", redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (link check)" }, signal: AbortSignal.timeout(20000) });
    return [url, res.status];
  } catch (e) {
    return [url, (e as Error).message];
  }
}

const results = await Promise.all([...urls].map(check));
const bad = results.filter(([, s]) => typeof s !== "number" || s >= 400);
for (const [u, s] of results) console.log(`${typeof s === "number" && s < 400 ? "✓" : "✗"} ${s} ${u}`);
console.log(`\n${results.length - bad.length}/${results.length} links OK`);
process.exit(bad.length ? 1 : 0);
