import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDictionary, localePath, t } from "@/lib/translations";
import { resolveLocale } from "@/lib/utils/params";
import { pageMetadata } from "@/lib/utils/metadata";
import { getDatasets, getDisparities, getResearchSummaries } from "@/lib/data";
import { PageHeader } from "@/components/shared/page-header";
import { ExternalLink } from "@/components/shared/external-link";
import { CorrelationNote } from "@/components/charts/correlation-note";
import { ResearchDashboard } from "@/components/charts/research-dashboard";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/research", dict.research.title, dict.research.intro);
}

export default async function ResearchPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const [summaries, datasets, disparities] = await Promise.all([getResearchSummaries(), getDatasets(), getDisparities()]);

  return (
    <>
      <PageHeader eyebrow={dict.nav.research} title={dict.research.title} intro={dict.research.intro} />
      <div className="container-page space-y-16 py-12">
        <CorrelationNote dict={dict} />

        <section aria-labelledby="dashboard-heading" id="dashboard">
          <h2 id="dashboard-heading" className="text-3xl sm:text-4xl">
            {dict.research.dashboardTitle}
          </h2>
          <p className="mt-2 mb-6 max-w-3xl text-lg text-muted-ink">{dict.research.dashboardIntro}</p>
          <ResearchDashboard datasets={datasets} />
        </section>

        <section aria-labelledby="studies-heading">
          <h2 id="studies-heading" className="text-3xl sm:text-4xl">
            {dict.research.articlesTitle}
          </h2>
          <ul className="mt-6 grid gap-6 lg:grid-cols-3">
            {summaries.map((s) => (
              <li key={s.slug}>
                <article className="card-interactive group relative flex h-full flex-col p-6">
                  <p className="eyebrow">{dict.research.topics[s.topic]}</p>
                  <h3 className="mt-3 text-xl leading-snug">
                    <Link href={localePath(locale, `/research/${s.slug}`)} className="text-charcoal no-underline after:absolute after:inset-0 group-hover:text-teal">
                      {t(s.title, locale)}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-muted-ink">{t(s.plainSummary, locale)}</p>
                  <p className="mt-4 text-sm text-muted-ink">
                    {s.citation.authors.split(",")[0]} et al., {s.citation.year}
                  </p>
                  <p className="mt-3 flex items-center gap-1.5 font-semibold text-teal">
                    {dict.research.readSummary} <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="disparities-heading">
          <h2 id="disparities-heading" className="text-3xl sm:text-4xl">
            {dict.research.disparitiesTitle}
          </h2>
          <p className="mt-2 max-w-3xl text-lg text-muted-ink">{dict.research.disparitiesIntro}</p>
          <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {disparities.map((d) => (
              <li key={d.id} id={d.id} className="card flex flex-col p-6">
                <h3 className="text-xl">{t(d.title, locale)}</h3>
                <p className="mt-2 flex-1">{t(d.body, locale)}</p>
                <ul className="mt-4 space-y-1 border-t border-sage-light pt-3 text-sm">
                  {d.references.map((r) => (
                    <li key={r.url}>
                      <ExternalLink href={r.url} newTabLabel={dict.a11y.opensInNewTab}>
                        {r.organization}: {r.title}
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
