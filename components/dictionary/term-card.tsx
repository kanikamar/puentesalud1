import Link from "next/link";
import type { MedicalTerm } from "@/types/content";
import { getDictionary, localePath, t, type Locale } from "@/lib/translations";

/** Shows a term in both languages, with the current locale's term first. */
export function TermCard({ term, locale }: { term: MedicalTerm; locale: Locale }) {
  const dict = getDictionary(locale);
  const primary = locale === "es" ? { text: term.termEs, lang: "es" } : { text: term.termEn, lang: "en" };
  const secondary = locale === "es" ? { text: term.termEn, lang: "en" } : { text: term.termEs, lang: "es" };
  return (
    <article className="card-interactive group relative flex h-full flex-col p-5">
      <h3 className="text-xl leading-snug">
        <Link href={localePath(locale, `/medical-dictionary/${term.slug}`)} lang={primary.lang} className="text-charcoal no-underline after:absolute after:inset-0 group-hover:text-teal">
          {primary.text}
        </Link>
      </h3>
      <p lang={secondary.lang} className="mt-1 font-semibold text-teal">
        <span className="sr-only">{dict.common.languageNames[secondary.lang]}: </span>
        {secondary.text}
      </p>
      <p className="mt-3 flex-1 text-[0.98rem] text-muted-ink">{t(term.definition, locale)}</p>
      <p className="mt-4 text-sm font-semibold text-muted-ink">{dict.termCategories[term.category]}</p>
    </article>
  );
}
