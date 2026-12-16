import Link from "next/link";
import { Clock, Languages } from "lucide-react";
import type { Article } from "@/types/content";
import { getDictionary, localePath, t, type Locale } from "@/lib/translations";
import { ContentIcon } from "@/components/shared/icon";

/** Card used on the homepage, library listing, and related-article lists. */
export function ArticleCard({ article, locale, headingLevel = "h3" }: { article: Article; locale: Locale; headingLevel?: "h2" | "h3" }) {
  const dict = getDictionary(locale);
  const H = headingLevel;
  return (
    <article className="card-interactive group relative flex h-full flex-col p-6">
      <p className="flex items-center gap-2 text-sm font-semibold text-teal">
        <ContentIcon name={article.category} className="h-4 w-4" />
        <span>
          <span className="sr-only">{dict.common.category}: </span>
          {dict.categories[article.category]}
        </span>
      </p>
      <H className="mt-3 text-xl leading-snug">
        <Link href={localePath(locale, `/health-library/${article.slug}`)} className="text-charcoal no-underline after:absolute after:inset-0 group-hover:text-teal">
          {t(article.title, locale)}
        </Link>
      </H>
      <p className="mt-2 flex-1 text-[0.98rem] text-muted-ink">{t(article.summary, locale)}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-sage-light pt-4 text-sm text-muted-ink">
        <span className="flex items-center gap-1.5">
          <Clock aria-hidden="true" className="h-4 w-4" />
          {dict.common.minRead(article.readingMinutes)}
        </span>
        <span className="flex items-center gap-1.5">
          <Languages aria-hidden="true" className="h-4 w-4" />
          <span className="sr-only">{dict.common.available}: </span>
          {article.languages.map((l) => (
            <span key={l} className="rounded bg-sage-50 px-1.5 py-0.5 text-xs font-bold text-charcoal">
              {l.toUpperCase()}
            </span>
          ))}
        </span>
      </div>
    </article>
  );
}
