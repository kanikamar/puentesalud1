import { notFound } from "next/navigation";
import { formatDate, getDictionary, locales, t, type Locale } from "@/lib/translations";
import { isLocale } from "@/lib/translations/config";
import { pageMetadata } from "@/lib/utils/metadata";
import { policyPages, type PolicySlug } from "@/lib/navigation";
import { policies } from "@/content/policies";
import { PageHeader } from "@/components/shared/page-header";

type Props = { params: Promise<{ locale: string; slug: string }> };

/** Only the slugs known at build time exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => policyPages.map((slug) => ({ locale, slug })));
}

async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !(policyPages as readonly string[]).includes(slug)) notFound();
  return { locale: locale as Locale, slug: slug as PolicySlug };
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await load(params);
  return pageMetadata(locale, `/policies/${slug}`, getDictionary(locale).policies[slug]);
}

export default async function PolicyPage({ params }: Props) {
  const { locale, slug } = await load(params);
  const dict = getDictionary(locale);
  const policy = policies[slug];
  return (
    <>
      <PageHeader title={dict.policies[slug]}>
        <p className="mt-4 text-muted-ink">
          {dict.common.lastReviewed}: <time dateTime={policy.updated}>{formatDate(policy.updated, locale)}</time>
        </p>
      </PageHeader>
      <div className="container-page max-w-3xl space-y-10 py-12">
        {policy.sections.map((s) => (
          <section key={s.heading.en}>
            <h2 className="text-2xl">{t(s.heading, locale)}</h2>
            {s.body.map((p) => (
              <p key={p.en} className="mt-3">
                {t(p, locale)}
              </p>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
