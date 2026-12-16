"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import type { MedicalTerm } from "@/types/content";
import { localePath, t } from "@/lib/translations";
import { useI18n } from "@/components/shared/i18n-provider";
import { searchTerms } from "./term-search";

/** Homepage preview: live search over the dictionary, showing the top matches. */
export function DictionaryPreview({ terms, featured }: { terms: MedicalTerm[]; featured: string[] }) {
  const { locale, dict } = useI18n();
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    if (!query.trim()) return featured.map((s) => terms.find((term) => term.slug === s)).filter((x): x is MedicalTerm => !!x);
    return searchTerms(terms, query).slice(0, 6);
  }, [query, terms, featured]);

  return (
    <div className="card p-5 sm:p-8">
      <label htmlFor="home-dictionary-search" className="sr-only">
        {dict.dictionary.searchLabel}
      </label>
      <div className="relative">
        <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 h-6 w-6 -translate-y-1/2 text-muted" />
        <input
          id="home-dictionary-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={dict.dictionary.searchPlaceholder}
          className="input min-h-14 pl-13 text-lg"
          aria-controls="home-dictionary-results"
        />
      </div>
      <div id="home-dictionary-results" aria-live="polite" className="mt-6">
        {results.length === 0 ? (
          <p className="py-6 text-center text-muted-ink">{dict.dictionary.previewEmpty}</p>
        ) : (
          <table className="w-full text-left">
            <caption className="sr-only">{dict.dictionary.title}</caption>
            <thead>
              <tr className="border-b-2 border-sage text-sm tracking-wider text-muted-ink uppercase">
                <th scope="col" className="py-2 pr-4">{dict.dictionary.english}</th>
                <th scope="col" className="py-2 pr-4">{dict.dictionary.spanish}</th>
                <th scope="col" className="hidden py-2 md:table-cell">{dict.dictionary.definitionEn.split(" (")[0]}</th>
              </tr>
            </thead>
            <tbody>
              {results.map((term) => (
                <tr key={term.slug} className="border-b border-sage-light last:border-0">
                  <th scope="row" className="py-3 pr-4 align-top font-semibold">
                    <Link href={localePath(locale, `/medical-dictionary/${term.slug}`)} lang="en">
                      {term.termEn}
                    </Link>
                  </th>
                  <td className="py-3 pr-4 align-top font-semibold" lang="es">
                    {term.termEs}
                  </td>
                  <td className="hidden py-3 align-top text-[0.95rem] text-muted-ink md:table-cell">{t(term.definition, locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Link href={localePath(locale, "/medical-dictionary")} className="btn-secondary mt-6">
        {dict.home.dictionaryCta} <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </div>
  );
}
