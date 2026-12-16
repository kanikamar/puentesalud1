import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPinned, Volume2, Stethoscope, BookOpen } from "lucide-react";
import { getDictionary, localePath, locales, t, type Locale } from "@/lib/translations";
import { isLocale } from "@/lib/translations/config";
import { pageMetadata } from "@/lib/utils/metadata";
import { getArticlesForTerm, getTerm, getTerms, getTermsBySlugs } from "@/lib/data";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ReferenceList } from "@/components/shared/reference-list";
import { Disclaimer } from "@/components/shared/disclaimer";
import { TermCard } from "@/components/dictionary/term-card";

type Props = { params: Promise<{ locale: string; slug: string }> };

/** Only the slugs known at build time exist; anything else is a 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const terms = await getTerms();
  return locales.flatMap((locale) => terms.map((term) => ({ locale, slug: term.slug })));
}

async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const term = await getTerm(slug);
  if (!term) notFound();
  return { locale: locale as Locale, term };
}

export async function generateMetadata({ params }: Props) {
  const { locale, term } = await load(params);
  const title = locale === "es" ? `${term.termEs} (${term.termEn})` : `${term.termEn} (${term.termEs})`;
  return pageMetadata(locale, `/medical-dictionary/${term.slug}`, title, t(term.definition, locale));
}

export default async function TermPage({ params }: Props) {
  const { locale, term } = await load(params);
  const dict = getDictionary(locale);
  const [related, articles] = await Promise.all([getTermsBySlugs(term.relatedTerms), getArticlesForTerm(term.slug)]);
  const primaryEn = locale === "en";

  const side = (lang: "en" | "es") => ({
    lang,
    label: lang === "en" ? dict.dictionary.english : dict.dictionary.spanish,
    term: lang === "en" ? term.termEn : term.termEs,
    pron: lang === "en" ? term.pronunciationEn : term.pronunciationEs,
    def: term.definition[lang],
    defLabel: lang === "en" ? dict.dictionary.definitionEn : dict.dictionary.definitionEs,
  });
  const columns = primaryEn ? [side("en"), side("es")] : [side("es"), side("en")];

  return (
    <article>
      <header className="border-b border-sage-light bg-white">
        <div className="container-page py-10">
          <Breadcrumbs
            label={dict.a11y.breadcrumb}
            items={[
              { href: localePath(locale), label: dict.nav.home },
              { href: localePath(locale, "/medical-dictionary"), label: dict.nav.medicalDictionary },
              { label: primaryEn ? term.termEn : term.termEs },
            ]}
          />
          <p className="mt-6 font-semibold text-teal">
            <Link href={`${localePath(locale, "/medical-dictionary")}?category=${term.category}`}>{dict.termCategories[term.category]}</Link>
          </p>
          <h1 className="mt-2 text-4xl sm:text-5xl">
            <span lang={columns[0].lang}>{columns[0].term}</span>
            <span className="mx-3 text-sage" aria-hidden="true">
              /
            </span>
            <span lang={columns[1].lang} className="text-teal">
              {columns[1].term}
            </span>
          </h1>
        </div>
      </header>

      <div className="container-page grid gap-10 py-10 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-8">
          <div className="grid gap-5 md:grid-cols-2">
            {columns.map((c) => (
              <section key={c.lang} lang={c.lang} aria-labelledby={`def-${c.lang}`} className="card p-6">
                <p className="eyebrow">{c.label}</p>
                <h2 id={`def-${c.lang}`} className="mt-2 text-2xl">
                  {c.term}
                </h2>
                {c.pron && (
                  <p className="mt-2 flex items-center gap-2 text-muted-ink" lang={locale}>
                    <Volume2 aria-hidden="true" className="h-4 w-4" />
                    <span>
                      <span className="sr-only">{dict.dictionary.pronunciation}: </span>
                      <span className="font-mono text-[0.95rem]">{c.pron}</span>
                    </span>
                  </p>
                )}
                <p className="mt-4 text-sm font-bold tracking-wider text-muted-ink uppercase" lang={locale}>
                  {c.defLabel}
                </p>
                <p className="mt-1 text-lg">{c.def}</p>
              </section>
            ))}
          </div>

          <section aria-labelledby="clinical-context" className="card p-6">
            <h2 id="clinical-context" className="flex items-center gap-2 text-2xl">
              <Stethoscope aria-hidden="true" className="h-6 w-6 text-teal" />
              {dict.dictionary.clinicalContext}
            </h2>
            <p className="mt-3 max-w-[68ch]">{t(term.clinicalContext, locale)}</p>
          </section>

          {term.regionalNotes && (
            <section aria-labelledby="regional-notes" className="rounded-[var(--radius-card)] border-l-4 border-sage bg-sage-50 p-6">
              <h2 id="regional-notes" className="flex items-center gap-2 text-2xl">
                <MapPinned aria-hidden="true" className="h-6 w-6 text-teal" />
                {dict.dictionary.regionalNotes}
              </h2>
              <p className="mt-3 max-w-[68ch]">{t(term.regionalNotes, locale)}</p>
            </section>
          )}

          <p className="text-[0.98rem] text-muted-ink">{dict.dictionary.translationNote}</p>

          <ReferenceList references={term.references} dict={dict} locale={locale} />
          <Disclaimer dict={dict} />
        </div>

        <aside className="space-y-8">
          {articles.length > 0 && (
            <section aria-labelledby="term-articles" className="card p-5">
              <h2 id="term-articles" className="flex items-center gap-2 font-sans text-sm font-bold tracking-wider text-muted-ink uppercase">
                <BookOpen aria-hidden="true" className="h-4 w-4" /> {dict.common.relatedArticles}
              </h2>
              <ul className="mt-3 space-y-2">
                {articles.map((a) => (
                  <li key={a.slug}>
                    <Link href={localePath(locale, `/health-library/${a.slug}`)} className="font-semibold">
                      {t(a.title, locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-terms" className="border-t border-sage-light bg-white py-12">
          <div className="container-page">
            <h2 id="related-terms" className="text-3xl">
              {dict.common.relatedTerms}
            </h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <TermCard term={r} locale={locale} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
