import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDictionary, localePath, type Locale } from "@/lib/translations";
import { HeroIllustration } from "@/components/illustrations/hero-illustration";

export function Hero({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-sage-light bg-white">
      <div className="container-page grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="eyebrow">{dict.meta.tagline}</p>
          <h1 id="hero-title" className="mt-4 text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            {dict.home.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl text-xl text-muted-ink">{dict.home.heroBody}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={localePath(locale, "/health-library")} className="btn-primary">
              {dict.home.heroPrimary} <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
            <Link href={localePath(locale, "/about")} className="btn-secondary">
              {dict.home.heroSecondary}
            </Link>
          </div>
        </div>
        <HeroIllustration label={dict.home.heroIllustrationAlt} className="mx-auto w-full max-w-md lg:max-w-lg" />
      </div>
    </section>
  );
}
