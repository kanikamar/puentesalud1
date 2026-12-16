import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Languages, XCircle, CheckCircle2 } from "lucide-react";
import { getDictionary, localePath, locales, switchLocalePath, t, localeLabels, type Locale } from "@/lib/translations";
import { isLocale } from "@/lib/translations/config";
import { pageMetadata } from "@/lib/utils/metadata";
import { getArticle, getArticles, getRelatedArticles, getTermsBySlugs } from "@/lib/data";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ContentMeta } from "@/components/shared/content-meta";
import { Disclaimer } from "@/components/shared/disclaimer";
import { ReferenceList } from "@/components/shared/reference-list";
import { ContentIcon } from "@/components/shared/icon";
import { VisualAid, KeyPoints } from "@/components/articles/visual-aid";
import { ArticleCard } from "@/components/articles/article-card";

type Props = { params: Promise<{ locale: string; slug: string }> };

/** Only the slugs known at build time exist; anything else is a 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const articles = await getArticles();
  return locales.flatMap((locale) => articles.map((a) => ({ locale, slug: a.slug })));
}

async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const article = await getArticle(slug);
  if (!article) notFound();
  return { locale: locale as Locale, article };
}

export async function generateMetadata({ params }: Props) {
  const { locale, article } = await load(params);
  return pageMetadata(locale, `/health-library/${article.slug}`, t(article.title, locale), t(article.summary, locale));
}

export default async function ArticlePage({ params }: Props) {
  const { locale, article } = await load(params);
  const dict = getDictionary(locale);
  const [related, terms] = await Promise.all([getRelatedArticles(article), getTermsBySlugs(article.relatedTerms)]);
  const otherLocales = locales.filter((l) => l !== locale && article.languages.includes(l));
  const path = `/health-library/${article.slug}`;

  const toc = [
    { id: "plain-language", label: dict.library.plainLanguage },
    { id: "clinical-definition", label: dict.library.clinicalDefinition },
    { id: "why-it-matters", label: dict.library.whyItMatters },
    { id: "misconceptions", label: dict.library.misconceptions },
    { id: "visual-aid", label: dict.library.visualAid },
    { id: "references", label: dict.common.references },
  ];

  return (
    <article lang={localeLabels[locale].htmlLang}>
      <header className="border-b border-sage-light bg-white">
        <div className="container-page py-10">
          <Breadcrumbs
            label={dict.a11y.breadcrumb}
            items={[
              { href: localePath(locale), label: dict.nav.home },
              { href: localePath(locale, "/health-library"), label: dict.nav.healthLibrary },
              { label: t(article.title, locale) },
            ]}
          />
          <p className="mt-6 flex items-center gap-2 font-semibold text-teal">
            <ContentIcon name={article.category} className="h-5 w-5" />
            <Link href={`${localePath(locale, "/health-library")}?category=${article.category}`}>{dict.categories[article.category]}</Link>
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl sm:text-5xl">{t(article.title, locale)}</h1>
          <p className="mt-4 max-w-3xl text-xl text-muted-ink">{t(article.summary, locale)}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-ink">
            <span className="flex items-center gap-1.5">
              <Clock aria-hidden="true" className="h-4 w-4" /> {dict.common.minRead(article.readingMinutes)}
            </span>
            {otherLocales.map((l) => (
              <Link key={l} href={switchLocalePath(localePath(locale, path), l)} hrefLang={l} className="flex items-center gap-1.5 font-semibold">
                <Languages aria-hidden="true" className="h-4 w-4" />
                {dict.library.readIn} <span lang={l}>{localeLabels[l].name}</span>
              </Link>
            ))}
          </div>
          <ContentMeta item={article} dict={dict} locale={locale} />
        </div>
      </header>

      <div className="container-page grid gap-10 py-10 lg:grid-cols-[1fr_18rem]">
        <div className="min-w-0">
          <Disclaimer dict={dict} className="mb-10" />

          <section aria-labelledby="plain-language" className="prose-ps">
            <h2 id="plain-language" className="mb-4 text-3xl">
              {dict.library.plainLanguage}
            </h2>
            {article.plainLanguage[locale].map((p) => (
              <p key={p} className="text-lg">
                {p}
              </p>
            ))}
          </section>

          <section aria-labelledby="clinical-definition" className="mt-10">
            <h2 id="clinical-definition" className="mb-4 text-3xl">
              {dict.library.clinicalDefinition}
            </h2>
            <div className="max-w-[68ch] rounded-xl border border-sage-light bg-white p-5">
              <p>{t(article.clinicalDefinition, locale)}</p>
            </div>
          </section>

          <section aria-labelledby="why-it-matters" className="mt-10 prose-ps">
            <h2 id="why-it-matters" className="mb-4 text-3xl">
              {dict.library.whyItMatters}
            </h2>
            <ul>
              {article.whyItMatters[locale].map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="misconceptions" className="mt-10">
            <h2 id="misconceptions" className="mb-4 text-3xl">
              {dict.library.misconceptions}
            </h2>
            <ul className="space-y-4">
              {article.misconceptions.map((m) => (
                <li key={m.myth.en} className="card grid gap-4 p-5 md:grid-cols-2">
                  <div className="flex gap-3">
                    <XCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-warn" />
                    <p>
                      <strong className="block text-warn">{dict.library.myth}</strong>
                      {t(m.myth, locale)}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                    <p>
                      <strong className="block text-teal">{dict.library.fact}</strong>
                      {t(m.fact, locale)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="visual-aid" className="mt-10">
            <h2 id="visual-aid" className="mb-4 text-3xl">
              {dict.library.visualAid}
            </h2>
            <VisualAid article={article} locale={locale} dict={dict} />
            {article.visualAid !== "key-points" && (
              <div className="mt-6">
                <KeyPoints article={article} locale={locale} dict={dict} />
              </div>
            )}
          </section>

          <ReferenceList references={article.references} dict={dict} locale={locale} />
        </div>

        <aside className="no-print space-y-8 lg:sticky lg:top-36 lg:self-start">
          <nav aria-labelledby="toc-heading" className="card p-5">
            <h2 id="toc-heading" className="font-sans text-sm font-bold tracking-wider text-muted-ink uppercase">
              {dict.library.onThisPage}
            </h2>
            <ul className="mt-3 space-y-2">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {terms.length > 0 && (
            <section aria-labelledby="terms-heading" className="card p-5">
              <h2 id="terms-heading" className="font-sans text-sm font-bold tracking-wider text-muted-ink uppercase">
                {dict.common.relatedTerms}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {terms.map((term) => (
                  <li key={term.slug}>
                    <Link
                      href={localePath(locale, `/medical-dictionary/${term.slug}`)}
                      className="inline-block rounded-full bg-sage-50 px-3 py-1.5 text-sm font-semibold no-underline hover:bg-sage-light"
                    >
                      {locale === "es" ? term.termEs : term.termEn}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="no-print border-t border-sage-light bg-white py-12">
          <div className="container-page">
            <h2 id="related-heading" className="text-3xl">
              {dict.common.relatedArticles}
            </h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((a) => (
                <li key={a.slug}>
                  <ArticleCard article={a} locale={locale} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
