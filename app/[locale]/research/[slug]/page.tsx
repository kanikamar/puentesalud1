import { notFound } from "next/navigation";
import { FlaskConical, Scale } from "lucide-react";
import { getDictionary, localePath, locales, t, type Locale } from "@/lib/translations";
import { isLocale } from "@/lib/translations/config";
import { pageMetadata } from "@/lib/utils/metadata";
import { getResearchSummaries, getResearchSummary } from "@/lib/data";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ContentMeta } from "@/components/shared/content-meta";
import { ExternalLink } from "@/components/shared/external-link";
import { Disclaimer } from "@/components/shared/disclaimer";

type Props = { params: Promise<{ locale: string; slug: string }> };

/** Only the slugs known at build time exist; anything else is a 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const list = await getResearchSummaries();
  return locales.flatMap((locale) => list.map((s) => ({ locale, slug: s.slug })));
}

async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const summary = await getResearchSummary(slug);
  if (!summary) notFound();
  return { locale: locale as Locale, summary };
}

export async function generateMetadata({ params }: Props) {
  const { locale, summary } = await load(params);
  return pageMetadata(locale, `/research/${summary.slug}`, t(summary.title, locale), t(summary.plainSummary, locale));
}

export default async function ResearchSummaryPage({ params }: Props) {
  const { locale, summary: s } = await load(params);
  const dict = getDictionary(locale);
  const lists: [string, string, string[]][] = [
    ["findings", dict.research.findings, s.findings[locale]],
    ["limitations", dict.research.limitations, s.limitations[locale]],
    ["implications", dict.research.implications, s.implications[locale]],
  ];

  return (
    <article>
      <header className="border-b border-sage-light bg-white">
        <div className="container-page py-10">
          <Breadcrumbs
            label={dict.a11y.breadcrumb}
            items={[
              { href: localePath(locale), label: dict.nav.home },
              { href: localePath(locale, "/research"), label: dict.nav.research },
              { label: t(s.title, locale) },
            ]}
          />
          <p className="eyebrow mt-6">{dict.research.topics[s.topic]}</p>
          <h1 className="mt-3 max-w-4xl text-4xl sm:text-5xl">{t(s.title, locale)}</h1>
          <p className="mt-4 max-w-3xl text-xl text-muted-ink">{t(s.plainSummary, locale)}</p>
          <ContentMeta item={s} dict={dict} locale={locale} />
        </div>
      </header>

      <div className="container-page max-w-5xl space-y-8 py-10">
        <div className="grid gap-5 md:grid-cols-2">
          <section aria-labelledby="question" className="card p-6">
            <h2 id="question" className="text-2xl">
              {dict.research.question}
            </h2>
            <p className="mt-3">{t(s.researchQuestion, locale)}</p>
          </section>
          <section aria-labelledby="design" className="card p-6">
            <h2 id="design" className="flex items-center gap-2 text-2xl">
              <FlaskConical aria-hidden="true" className="h-6 w-6 text-teal" /> {dict.research.design}
            </h2>
            <p className="mt-3">{t(s.studyDesign, locale)}</p>
          </section>
        </div>

        {lists.map(([id, title, items]) => (
          <section key={id} aria-labelledby={id}>
            <h2 id={id} className="text-3xl">
              {title}
            </h2>
            <ul className="mt-4 max-w-[70ch] list-disc space-y-2 pl-6 text-lg">
              {items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        ))}

        <section aria-labelledby="causality" className="flex gap-4 rounded-[var(--radius-card)] border-2 border-sage bg-white p-6">
          <Scale aria-hidden="true" className="h-7 w-7 shrink-0 text-teal" />
          <div>
            <h2 id="causality" className="text-2xl">
              {dict.research.causality}
            </h2>
            <p className="mt-2">{t(s.causalityNote, locale)}</p>
          </div>
        </section>

        <section aria-labelledby="citation" className="border-t border-sage-light pt-8">
          <h2 id="citation" className="text-2xl">
            {dict.research.citation}
          </h2>
          <p className="mt-3">
            {s.citation.authors}. <cite>{s.citation.title}</cite>. {s.citation.journal}.{" "}
            {s.citation.doi && (
              <ExternalLink href={s.citation.url} newTabLabel={dict.a11y.opensInNewTab}>
                doi:{s.citation.doi}
              </ExternalLink>
            )}
          </p>
        </section>
        <Disclaimer dict={dict} />
      </div>
    </article>
  );
}
