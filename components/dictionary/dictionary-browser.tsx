"use client";

import { useMemo } from "react";
import { Search } from "lucide-react";
import type { MedicalTerm } from "@/types/content";
import { termCategories } from "@/types/content";
import { useI18n } from "@/components/shared/i18n-provider";
import { useQueryState } from "@/lib/utils/use-query-state";
import { EmptyState } from "@/components/shared/empty-state";
import { cn } from "@/lib/utils/cn";
import { TermCard } from "./term-card";
import { initial, searchTerms } from "./term-search";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export function DictionaryBrowser({ terms }: { terms: MedicalTerm[] }) {
  const { locale, dict } = useI18n();
  const [query, setQuery] = useQueryState("q");
  const [letter, setLetter] = useQueryState("letter");
  const [category, setCategory] = useQueryState("category");
  const [sortParam, setSort] = useQueryState("sort");
  const sortLang: "en" | "es" = sortParam === "en" || sortParam === "es" ? sortParam : locale;

  const termName = (term: MedicalTerm) => (sortLang === "es" ? term.termEs : term.termEn);

  const sorted = useMemo(
    () => [...terms].sort((a, b) => termName(a).localeCompare(termName(b), sortLang)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [terms, sortLang],
  );

  const available = useMemo(() => new Set(sorted.map((term) => initial(termName(term)))), [sorted]); // eslint-disable-line react-hooks/exhaustive-deps

  const filtered = useMemo(() => {
    let list = query ? searchTerms(sorted, query) : sorted;
    if (category) list = list.filter((term) => term.category === category);
    if (letter && !query) list = list.filter((term) => initial(termName(term)) === letter);
    return list;
  }, [sorted, query, category, letter]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-8">
      <div className="card space-y-6 p-5 sm:p-6">
        <div>
          <label htmlFor="dictionary-search" className="mb-2 block text-lg font-semibold">
            {dict.dictionary.searchLabel}
          </label>
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 h-6 w-6 -translate-y-1/2 text-muted" />
            <input
              id="dictionary-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (letter) setLetter("");
              }}
              placeholder={dict.dictionary.searchPlaceholder}
              className="input min-h-14 pl-13 text-lg"
              aria-describedby="dictionary-count"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="dictionary-category" className="mb-2 block font-semibold">
              {dict.common.category}
            </label>
            <select id="dictionary-category" className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">{dict.common.allCategories}</option>
              {termCategories.map((c) => (
                <option key={c} value={c}>
                  {dict.termCategories[c]}
                </option>
              ))}
            </select>
          </div>
          <fieldset>
            <legend className="mb-2 font-semibold">{dict.dictionary.sortBy}</legend>
            <div className="flex gap-2">
              {(["en", "es"] as const).map((l) => (
                <button key={l} type="button" aria-pressed={sortLang === l} onClick={() => setSort(l)} className={sortLang === l ? "chip-on" : "chip-off"}>
                  {l === "en" ? dict.dictionary.english : dict.dictionary.spanish}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <nav aria-label={dict.dictionary.browseAZ}>
          <p className="mb-2 font-semibold" aria-hidden="true">
            {dict.dictionary.browseAZ}
          </p>
          <ul className="flex flex-wrap gap-1.5">
            <li>
              <button type="button" aria-pressed={!letter} onClick={() => setLetter("")} className={cn("h-10 rounded-lg px-3 text-sm font-bold", !letter ? "bg-teal text-white" : "bg-sage-50 hover:bg-sage-light")}>
                {dict.dictionary.all}
              </button>
            </li>
            {ALPHABET.map((ch) => {
              const enabled = available.has(ch);
              const active = letter === ch;
              return (
                <li key={ch}>
                  <button
                    type="button"
                    disabled={!enabled}
                    aria-pressed={active}
                    onClick={() => {
                      setLetter(ch);
                      setQuery("");
                    }}
                    className={cn(
                      "h-10 w-10 rounded-lg text-sm font-bold",
                      active ? "bg-teal text-white" : enabled ? "bg-sage-50 hover:bg-sage-light" : "cursor-not-allowed text-muted opacity-50",
                    )}
                  >
                    {ch}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <p id="dictionary-count" role="status" aria-live="polite" className="text-muted-ink">
        {dict.dictionary.termCount(filtered.length)}
      </p>

      {filtered.length === 0 ? (
        <EmptyState message={dict.dictionary.previewEmpty} />
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((term) => (
            <li key={term.slug}>
              <TermCard term={term} locale={locale} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
