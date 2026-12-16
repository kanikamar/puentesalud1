"use client";

import { useMemo } from "react";
import { Search } from "lucide-react";
import type { Article } from "@/types/content";
import { articleCategories } from "@/types/content";
import { locales } from "@/lib/translations";
import { useI18n } from "@/components/shared/i18n-provider";
import { matchesAll, tokenize } from "@/lib/search/normalize";
import { useQueryState } from "@/lib/utils/use-query-state";
import { ArticleCard } from "./article-card";
import { EmptyState } from "@/components/shared/empty-state";
import { ContentIcon } from "@/components/shared/icon";
import { cn } from "@/lib/utils/cn";

export function LibraryBrowser({ articles }: { articles: Article[] }) {
  const { locale, dict } = useI18n();
  const [query, setQuery] = useQueryState("q");
  const [category, setCategory] = useQueryState("category");
  const [language, setLanguage] = useQueryState("lang");

  const filtered = useMemo(() => {
    const tokens = tokenize(query);
    return articles.filter((a) => {
      if (category && a.category !== category) return false;
      if (language && !a.languages.includes(language as (typeof locales)[number])) return false;
      if (tokens.length === 0) return true;
      const hay = [a.title.en, a.title.es, a.summary.en, a.summary.es, ...a.plainLanguage.en, ...a.plainLanguage.es, dict.categories[a.category]].join(" ");
      return matchesAll(hay, tokens);
    });
  }, [articles, query, category, language, dict]);

  const hasFilters = !!(query || category || language);

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr]">
      <aside aria-label={dict.common.category} className="space-y-6">
        <div>
          <label htmlFor="library-search" className="mb-2 block font-semibold">
            {dict.library.searchLabel}
          </label>
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              id="library-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.library.searchPlaceholder}
              className="input pl-11"
            />
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 font-semibold">{dict.common.category}</legend>
          <ul className="space-y-1">
            {["", ...articleCategories].map((c) => {
              const active = category === c;
              return (
                <li key={c || "all"}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(c)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[0.98rem] transition-colors",
                      active ? "bg-teal font-semibold text-white" : "text-charcoal hover:bg-sage-50",
                    )}
                  >
                    {c ? <ContentIcon name={c} className="h-4 w-4 shrink-0" /> : null}
                    {c ? dict.categories[c] : dict.common.allCategories}
                  </button>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <div>
          <label htmlFor="library-lang" className="mb-2 block font-semibold">
            {dict.common.language}
          </label>
          <select id="library-lang" value={language} onChange={(e) => setLanguage(e.target.value)} className="input">
            <option value="">{dict.common.allLanguages}</option>
            {locales.map((l) => (
              <option key={l} value={l}>
                {dict.common.languageNames[l]}
              </option>
            ))}
          </select>
        </div>
      </aside>

      <section aria-labelledby="library-results-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 id="library-results-heading" className="text-2xl">
            {category ? dict.categories[category] : dict.library.all}
          </h2>
          <div className="flex items-center gap-3">
            <p role="status" aria-live="polite" className="text-muted-ink">
              {dict.common.showing(filtered.length, articles.length)}
            </p>
            {hasFilters && (
              <button
                type="button"
                className="btn-ghost min-h-9 py-1 text-sm"
                onClick={() => {
                  setQuery("");
                  setCategory("");
                  setLanguage("");
                }}
              >
                {dict.common.clearFilters}
              </button>
            )}
          </div>
        </div>
        {filtered.length === 0 ? (
          <EmptyState message={dict.common.noResults} />
        ) : (
          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} locale={locale} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
