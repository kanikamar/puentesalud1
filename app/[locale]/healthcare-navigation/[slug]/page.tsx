import Link from "next/link";
import { notFound } from "next/navigation";
import { Lightbulb } from "lucide-react";
import { getDictionary, localePath, locales, t, type Locale } from "@/lib/translations";
import { isLocale } from "@/lib/translations/config";
import { pageMetadata } from "@/lib/utils/metadata";
import { getGuide, getGuides, getTermsBySlugs } from "@/lib/data";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ContentMeta } from "@/components/shared/content-meta";
import { ReferenceList } from "@/components/shared/reference-list";
import { Disclaimer } from "@/components/shared/disclaimer";
import { ContentIcon } from "@/components/shared/icon";
import { GuideActions } from "@/components/navigation-guides/guide-actions";

type Props = { params: Promise<{ locale: string; slug: string }> };

/** Only the slugs known at build time exist; anything else is a 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const guides = await getGuides();
  return locales.flatMap((locale) => guides.map((g) => ({ locale, slug: g.slug })));
}

async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const guide = await getGuide(slug);
  if (!guide) notFound();
  return { locale: locale as Locale, guide };
}

export async function generateMetadata({ params }: Props) {
  const { locale, guide } = await load(params);
  return pageMetadata(locale, `/healthcare-navigation/${guide.slug}`, t(guide.title, locale), t(guide.summary, locale));
}

export default async function GuidePage({ params }: Props) {
  const { locale, guide } = await load(params);
  const dict = getDictionary(locale);
  const terms = await getTermsBySlugs(guide.terms);

  const handout = [
    `${t(guide.title, locale)} — Puente Salud`,
    "",
    t(guide.summary, locale),
    "",
    ...guide.steps.flatMap((s, i) => [`${dict.navigation.stepLabel(i + 1)}: ${t(s.title, locale)}`, t(s.body, locale), ""]),
    ...(guide.tips ? [`${dict.navigation.tips}:`, ...guide.tips[locale].map((tip) => `- ${tip}`), ""] : []),
    `${dict.navigation.importantTerms}:`,
    ...terms.map((term) => `- ${term.termEn} / ${term.termEs}: ${t(term.definition, locale)}`),
    "",
    `${dict.common.references}:`,
    ...guide.references.map((r) => `- ${r.organization}. ${r.title}. ${r.url}`),
    "",
    dict.disclaimer.body,
  ].join("\n");

  return (
    <article>
      <header className="border-b border-sage-light bg-white">
        <div className="container-page py-10">
          <Breadcrumbs
            label={dict.a11y.breadcrumb}
            items={[
              { href: localePath(locale), label: dict.nav.home },
              { href: localePath(locale, "/healthcare-navigation"), label: dict.nav.healthcareNavigation },
              { label: t(guide.title, locale) },
            ]}
          />
          <span className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal">
            <ContentIcon name={guide.icon} className="h-7 w-7" />
          </span>
          <h1 className="mt-4 max-w-4xl text-4xl sm:text-5xl">{t(guide.title, locale)}</h1>
          <p className="mt-4 max-w-3xl text-xl text-muted-ink">{t(guide.summary, locale)}</p>
          <ContentMeta item={guide} dict={dict} locale={locale} />
        </div>
      </header>

      <div className="container-page grid gap-10 py-10 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0">
          <h2 className="text-3xl">{dict.navigation.steps}</h2>
          <ol className="mt-6 space-y-5">
            {guide.steps.map((step, i) => (
              <li key={i} className="card flex gap-5 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal font-serif text-xl font-semibold text-white" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl">
                    <span className="sr-only">{dict.navigation.stepLabel(i + 1)}: </span>
                    {t(step.title, locale)}
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-lg">{t(step.body, locale)}</p>
                </div>
              </li>
            ))}
          </ol>

          {guide.tips && (
            <section aria-labelledby="tips" className="mt-10 rounded-[var(--radius-card)] border-l-4 border-sage bg-sage-50 p-6">
              <h2 id="tips" className="flex items-center gap-2 text-2xl">
                <Lightbulb aria-hidden="true" className="h-6 w-6 text-teal" /> {dict.navigation.tips}
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                {guide.tips[locale].map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </section>
          )}

          <ReferenceList references={guide.references} dict={dict} locale={locale} />
          <Disclaimer dict={dict} className="mt-10" />
        </div>

        <aside className="space-y-6 lg:sticky lg:top-36 lg:self-start">
          <GuideActions filename={`puente-salud-${guide.slug}-${locale}.txt`} text={handout} />
          {terms.length > 0 && (
            <section aria-labelledby="guide-terms" className="card p-5">
              <h2 id="guide-terms" className="font-sans text-sm font-bold tracking-wider text-muted-ink uppercase">
                {dict.navigation.importantTerms}
              </h2>
              <dl className="mt-3 space-y-3">
                {terms.map((term) => (
                  <div key={term.slug}>
                    <dt className="font-semibold">
                      <Link href={localePath(locale, `/medical-dictionary/${term.slug}`)}>
                        <span lang="en">{term.termEn}</span> / <span lang="es">{term.termEs}</span>
                      </Link>
                    </dt>
                    <dd className="text-[0.95rem] text-muted-ink">{t(term.definition, locale)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </aside>
      </div>
    </article>
  );
}
