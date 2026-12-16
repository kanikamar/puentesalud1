import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDictionary, localePath, t } from "@/lib/translations";
import { resolveLocale } from "@/lib/utils/params";
import { pageMetadata } from "@/lib/utils/metadata";
import { getGuides } from "@/lib/data";
import { PageHeader } from "@/components/shared/page-header";
import { Disclaimer } from "@/components/shared/disclaimer";
import { ContentIcon } from "@/components/shared/icon";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/healthcare-navigation", dict.navigation.title, dict.navigation.intro);
}

export default async function HealthcareNavigationPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const guides = await getGuides();
  return (
    <>
      <PageHeader eyebrow={dict.nav.healthcareNavigation} title={dict.navigation.title} intro={dict.navigation.intro} />
      <div className="container-page py-12">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((g, i) => (
            <li key={g.slug}>
              <article className="card-interactive group relative flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal">
                    <ContentIcon name={g.icon} className="h-6 w-6" />
                  </span>
                  <span className="font-serif text-3xl text-sage" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="mt-4 text-xl leading-snug">
                  <Link href={localePath(locale, `/healthcare-navigation/${g.slug}`)} className="text-charcoal no-underline after:absolute after:inset-0 group-hover:text-teal">
                    {t(g.title, locale)}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-muted-ink">{t(g.summary, locale)}</p>
                <p className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-teal">
                  {g.steps.length} · {dict.navigation.steps} <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </p>
              </article>
            </li>
          ))}
        </ul>
        <Disclaimer dict={dict} className="mt-12 max-w-3xl" />
      </div>
    </>
  );
}
