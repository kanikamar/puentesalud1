import Link from "next/link";
import { BookOpen, BookA, Compass, Microscope, GraduationCap } from "lucide-react";
import { getDictionary } from "@/lib/translations";
import { resolveLocale } from "@/lib/utils/params";
import { pageMetadata } from "@/lib/utils/metadata";
import { searchSite, type SearchResultType } from "@/lib/search";
import { PageHeader } from "@/components/shared/page-header";
import { SearchForm } from "@/components/search/search-form";
import { EmptyState } from "@/components/shared/empty-state";
import { ExternalLink } from "@/components/shared/external-link";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ q?: string | string[] }> };

const typeIcons: Record<SearchResultType, typeof BookOpen> = {
  article: BookOpen,
  term: BookA,
  guide: Compass,
  research: Microscope,
  resource: GraduationCap,
};

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return { ...pageMetadata(locale, "/search", dict.search.title), robots: { index: false } };
}

export default async function SearchPage({ params, searchParams }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const raw = (await searchParams).q;
  const query = (Array.isArray(raw) ? raw[0] : raw ?? "").slice(0, 200);
  const results = query.trim() ? await searchSite(query, locale) : [];

  return (
    <>
      <PageHeader title={dict.search.title}>
        <SearchForm id="page-search" defaultValue={query} className="mt-6 max-w-2xl" size="lg" />
      </PageHeader>
      <div className="container-page max-w-4xl py-10">
        {!query.trim() ? (
          <p className="text-lg text-muted-ink">{dict.search.noQuery}</p>
        ) : (
          <>
            <h2 className="text-2xl">
              {dict.search.resultsFor} “{query}”
            </h2>
            <p role="status" className="mt-1 text-muted-ink">
              {dict.search.resultCount(results.length)}
            </p>
            {results.length === 0 ? (
              <div className="mt-6">
                <EmptyState message={dict.search.noResults} />
              </div>
            ) : (
              <ul className="mt-6 space-y-4">
                {results.map((r) => {
                  const Icon = typeIcons[r.type];
                  return (
                    <li key={r.href} className="card p-5">
                      <p className="flex items-center gap-1.5 text-sm font-semibold text-teal">
                        <Icon aria-hidden="true" className="h-4 w-4" /> {dict.search.types[r.type]}
                      </p>
                      <h3 className="mt-1 text-xl">
                        {r.external ? (
                          <ExternalLink href={r.href} newTabLabel={dict.a11y.opensInNewTab}>
                            {r.title}
                          </ExternalLink>
                        ) : (
                          <Link href={r.href}>{r.title}</Link>
                        )}
                        {r.alt && <span className="ml-2 font-sans text-base font-semibold text-muted-ink">({r.alt})</span>}
                      </h3>
                      <p className="mt-1 text-muted-ink">{r.snippet}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}
      </div>
    </>
  );
}
