import Link from "next/link";
import { ArrowRight, BookA, Compass, HeartPulse, Microscope, ShieldCheck, Languages, Link2, MessageSquareText } from "lucide-react";
import { getDictionary, localePath, t } from "@/lib/translations";
import { resolveLocale } from "@/lib/utils/params";
import { pageMetadata } from "@/lib/utils/metadata";
import { getArticles, getDatasets, getTerms } from "@/lib/data";
import { Hero } from "@/components/homepage/hero";
import { ArticleCard } from "@/components/articles/article-card";
import { DictionaryPreview } from "@/components/dictionary/dictionary-preview";
import { DatasetChart } from "@/components/charts/dataset-chart";
import { ExternalLink } from "@/components/shared/external-link";
import { Disclaimer } from "@/components/shared/disclaimer";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/", `${dict.meta.siteName} — ${dict.meta.tagline}`, dict.meta.description);
}

export default async function HomePage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const [articles, terms, datasets] = await Promise.all([getArticles(), getTerms(), getDatasets()]);
  const recent = articles.slice(0, 3);
  const hypertension = datasets.find((d) => d.id === "adult-hypertension-2017-2018");
  const food = datasets.find((d) => d.id === "household-food-insecurity");
  const obesity = datasets.find((d) => d.id === "adult-obesity-2017-2018");

  const categories = [
    { key: "conditions", href: "/health-library", Icon: HeartPulse },
    { key: "terminology", href: "/medical-dictionary", Icon: BookA },
    { key: "preventive", href: "/health-library?category=preventive-medicine", Icon: ShieldCheck },
    { key: "navigation", href: "/healthcare-navigation", Icon: Compass },
    { key: "research", href: "/research", Icon: Microscope },
  ] as const;

  const stats = [
    hypertension && { ds: hypertension, point: hypertension.points[0] },
    obesity && { ds: obesity, point: obesity.points[0] },
    food && { ds: food, point: food.points[food.points.length - 1] },
  ].filter((x): x is NonNullable<typeof x> => !!x);

  const missionIcons = [Languages, Link2, MessageSquareText];

  return (
    <>
      <Hero locale={locale} />

      {/* C. Featured categories */}
      <section aria-labelledby="categories-heading" className="container-page py-16">
        <h2 id="categories-heading" className="text-3xl sm:text-4xl">
          {dict.home.categoriesTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-lg text-muted-ink">{dict.home.categoriesIntro}</p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map(({ key, href, Icon }) => (
            <li key={key}>
              <Link href={localePath(locale, href)} className="card-interactive group flex h-full flex-col p-6 no-underline">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <span className="mt-4 font-serif text-xl font-semibold text-charcoal group-hover:text-teal">{dict.home.categories[key].title}</span>
                <span className="mt-2 flex-1 text-[0.98rem] text-muted-ink">{dict.home.categories[key].body}</span>
                <ArrowRight aria-hidden="true" className="mt-4 h-5 w-5 text-teal transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* D. Featured educational resources */}
      <section aria-labelledby="featured-heading" className="border-y border-sage-light bg-white py-16">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="featured-heading" className="text-3xl sm:text-4xl">
                {dict.home.featuredTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-lg text-muted-ink">{dict.home.featuredIntro}</p>
            </div>
            <Link href={localePath(locale, "/health-library")} className="btn-ghost">
              {dict.common.viewAll} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {recent.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} locale={locale} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* E. Medical dictionary preview */}
      <section aria-labelledby="dictionary-heading" className="container-page grid gap-10 py-16 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="eyebrow">{dict.nav.medicalDictionary}</p>
          <h2 id="dictionary-heading" className="mt-3 text-3xl sm:text-4xl">
            {dict.home.dictionaryTitle}
          </h2>
          <p className="mt-3 text-lg text-muted-ink">{dict.home.dictionaryIntro}</p>
          <p className="mt-6 rounded-xl bg-sage-50 p-4 text-[0.98rem]">{dict.dictionary.translationNote}</p>
        </div>
        <DictionaryPreview terms={terms} featured={["blood-pressure", "inflammation", "blood-glucose", "hypertension", "kidney", "bloodstream"]} />
      </section>

      {/* F. Public health research preview */}
      <section aria-labelledby="research-heading" className="bg-charcoal py-16 text-cream">
        <div className="container-page">
          <p className="eyebrow text-sage">{dict.nav.research}</p>
          <h2 id="research-heading" className="mt-3 text-3xl text-white sm:text-4xl">
            {dict.home.researchTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-sage-light">{dict.home.researchIntro}</p>

          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {stats.map(({ ds, point }) => (
              <li key={ds.id} className="rounded-[var(--radius-card)] bg-white/5 p-6 ring-1 ring-white/10">
                <p className="font-serif text-5xl font-semibold text-white">
                  {point.value.toFixed(1)}
                  {ds.unit}
                </p>
                <p className="mt-2 text-cream">{t(ds.title, locale)}</p>
                <p className="mt-1 text-sm text-sage-light">{t(point.label, locale)}</p>
                <p className="mt-3 text-sm text-sage-light">
                  {dict.research.source}:{" "}
                  <ExternalLink href={ds.source.url} newTabLabel={dict.a11y.opensInNewTab} className="text-cream underline">
                    {ds.source.organization}
                  </ExternalLink>
                </p>
              </li>
            ))}
          </ul>

          {hypertension && (
            <figure className="mt-8 rounded-[var(--radius-card)] bg-white p-6 text-charcoal">
              <figcaption className="font-serif text-xl font-semibold">{t(hypertension.title, locale)}</figcaption>
              <p className="text-sm text-muted-ink">{t(hypertension.groups![1].label, locale)}</p>
              <div aria-hidden="true">
                <DatasetChart dataset={hypertension} group="age" locale={locale} height={260} />
              </div>
              <p className="sr-only">
                {hypertension.points
                  .filter((p) => p.group === "age")
                  .map((p) => `${t(p.label, locale)}: ${p.value}%`)
                  .join("; ")}
              </p>
              <p className="mt-2 text-sm text-muted-ink">
                {dict.research.dataStatus[hypertension.dataStatus]} · {dict.research.correlationTitle}
              </p>
            </figure>
          )}

          <Link href={`${localePath(locale, "/research")}#dashboard`} className="btn mt-8 bg-sage text-charcoal hover:bg-sage-light">
            {dict.home.researchCta} <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* G. Mission */}
      <section aria-labelledby="mission-heading" className="container-page grid gap-10 py-16 lg:grid-cols-2">
        <div>
          <p className="eyebrow">{dict.home.missionEyebrow}</p>
          <h2 id="mission-heading" className="mt-3 text-3xl sm:text-4xl">
            {dict.home.missionTitle}
          </h2>
          {dict.home.missionBody.map((p) => (
            <p key={p} className="mt-4 text-lg">
              {p}
            </p>
          ))}
          <Link href={localePath(locale, "/about")} className="btn-secondary mt-6">
            {dict.home.heroSecondary}
          </Link>
        </div>
        <ul className="space-y-4">
          {dict.home.missionPoints.map((p, i) => {
            const Icon = missionIcons[i % missionIcons.length];
            return (
              <li key={p.title} className="card flex gap-4 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal text-white">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xl">{p.title}</h3>
                  <p className="mt-1 text-muted-ink">{p.body}</p>
                </div>
              </li>
            );
          })}
          <li>
            <Disclaimer dict={dict} />
          </li>
        </ul>
      </section>
    </>
  );
}
