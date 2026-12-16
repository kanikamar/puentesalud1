import Link from "next/link";
import { getDictionary, localePath, t } from "@/lib/translations";
import { resolveLocale } from "@/lib/utils/params";
import { pageMetadata } from "@/lib/utils/metadata";
import { getArticles, getDatasets, getDisparities, getGuides, getResearchSummaries, getTerms } from "@/lib/data";
import { PageHeader } from "@/components/shared/page-header";
import { ExternalLink } from "@/components/shared/external-link";
import type { Reference } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/sources", dict.sources.title, dict.sources.intro);
}

export default async function SourcesPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const [articles, terms, guides, research, datasets, disparities] = await Promise.all([
    getArticles(),
    getTerms(),
    getGuides(),
    getResearchSummaries(),
    getDatasets(),
    getDisparities(),
  ]);

  // url → { reference, pages citing it }
  const map = new Map<string, { ref: Reference; citedOn: Map<string, string> }>();
  const add = (ref: Reference, href: string, label: string) => {
    const entry = map.get(ref.url) ?? { ref, citedOn: new Map() };
    entry.citedOn.set(href, label);
    map.set(ref.url, entry);
  };
  articles.forEach((a) => a.references.forEach((r) => add(r, localePath(locale, `/health-library/${a.slug}`), t(a.title, locale))));
  terms.forEach((x) => x.references.forEach((r) => add(r, localePath(locale, `/medical-dictionary/${x.slug}`), locale === "es" ? x.termEs : x.termEn)));
  guides.forEach((g) => g.references.forEach((r) => add(r, localePath(locale, `/healthcare-navigation/${g.slug}`), t(g.title, locale))));
  research.forEach((s) => add(s.citation, localePath(locale, `/research/${s.slug}`), t(s.title, locale)));
  datasets.forEach((d) => add(d.source, `${localePath(locale, "/research")}#dashboard`, t(d.title, locale)));
  disparities.forEach((d) => d.references.forEach((r) => add(r, `${localePath(locale, "/research")}#${d.id}`, t(d.title, locale))));

  const byOrg = new Map<string, { ref: Reference; citedOn: Map<string, string> }[]>();
  for (const entry of map.values()) {
    const list = byOrg.get(entry.ref.organization) ?? [];
    list.push(entry);
    byOrg.set(entry.ref.organization, list);
  }
  const orgs = [...byOrg.keys()].sort((a, b) => a.localeCompare(b));

  return (
    <>
      <PageHeader title={dict.sources.title} intro={dict.sources.intro} />
      <div className="container-page max-w-5xl space-y-10 py-12">
        {orgs.map((org) => (
          <section key={org} aria-labelledby={`org-${org}`}>
            <h2 id={`org-${org}`} className="text-2xl">
              {org}
            </h2>
            <ul className="mt-4 space-y-4">
              {byOrg.get(org)!.map(({ ref, citedOn }) => (
                <li key={ref.url} className="card p-5">
                  <ExternalLink href={ref.url} newTabLabel={dict.a11y.opensInNewTab} className="font-semibold">
                    {ref.title}
                  </ExternalLink>{" "}
                  <span className="text-sm text-muted-ink">({dict.common.sourceLanguage[ref.language]})</span>
                  <p className="mt-2 text-sm text-muted-ink">
                    {dict.sources.citedOn}:{" "}
                    {[...citedOn.entries()].map(([href, label], i) => (
                      <span key={href}>
                        {i > 0 && " · "}
                        <Link href={href}>{label}</Link>
                      </span>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
