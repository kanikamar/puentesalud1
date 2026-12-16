"use client";

import { useMemo } from "react";
import { BadgeCheck, CircleAlert, Search } from "lucide-react";
import type { StudentResource } from "@/types/content";
import { resourceCategories } from "@/types/content";
import { t } from "@/lib/translations";
import { useI18n } from "@/components/shared/i18n-provider";
import { useQueryState } from "@/lib/utils/use-query-state";
import { matchesAll, tokenize } from "@/lib/search/normalize";
import { ExternalLink } from "@/components/shared/external-link";
import { EmptyState } from "@/components/shared/empty-state";

export function ResourceBrowser({ resources }: { resources: StudentResource[] }) {
  const { locale, dict } = useI18n();
  const [query, setQuery] = useQueryState("q");
  const [category, setCategory] = useQueryState("category");
  const [status, setStatus] = useQueryState("status");

  const filtered = useMemo(() => {
    const tokens = tokenize(query);
    return resources.filter((r) => {
      if (category && r.category !== category) return false;
      if (status && r.verification !== status) return false;
      return matchesAll([r.title.en, r.title.es, r.organization, r.description.en, r.description.es, dict.students.categories[r.category]].join(" "), tokens);
    });
  }, [resources, query, category, status, dict]);

  return (
    <div className="space-y-8">
      <div className="card grid gap-4 p-5 md:grid-cols-3">
        <div>
          <label htmlFor="resource-search" className="mb-2 block font-semibold">
            {dict.students.searchLabel}
          </label>
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-muted" />
            <input id="resource-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={dict.students.searchPlaceholder} className="input pl-11" />
          </div>
        </div>
        <div>
          <label htmlFor="resource-category" className="mb-2 block font-semibold">
            {dict.common.category}
          </label>
          <select id="resource-category" className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">{dict.common.allCategories}</option>
            {resourceCategories.map((c) => (
              <option key={c} value={c}>
                {dict.students.categories[c]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="resource-status" className="mb-2 block font-semibold">
            {dict.students.verification}
          </label>
          <select id="resource-status" className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">{dict.students.all}</option>
            <option value="verified">{dict.students.verified}</option>
            <option value="submitted">{dict.students.submitted}</option>
          </select>
        </div>
      </div>

      <p role="status" aria-live="polite" className="text-muted-ink">
        {dict.common.showing(filtered.length, resources.length)}
      </p>

      {filtered.length === 0 ? (
        <EmptyState message={dict.common.noResults} />
      ) : (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => {
            const verified = r.verification === "verified";
            return (
              <li key={r.id}>
                <article className={`card flex h-full flex-col p-6 ${verified ? "" : "border-2 border-dashed border-warn/50"}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-teal">{dict.students.categories[r.category]}</p>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${verified ? "bg-teal-50 text-teal" : "bg-warn-50 text-warn"}`}
                    >
                      {verified ? <BadgeCheck aria-hidden="true" className="h-3.5 w-3.5" /> : <CircleAlert aria-hidden="true" className="h-3.5 w-3.5" />}
                      {verified ? dict.students.verified : dict.students.submitted}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl leading-snug">{t(r.title, locale)}</h3>
                  <p className="mt-1 text-sm font-semibold text-muted-ink">{r.organization}</p>
                  <p className="mt-3 flex-1">{t(r.description, locale)}</p>
                  {!verified && <p className="mt-3 rounded-lg bg-warn-50 p-2 text-sm text-warn">{dict.students.submittedWarning}</p>}
                  <div className="mt-4 flex items-center justify-between border-t border-sage-light pt-4 text-sm">
                    <span className="text-muted-ink">
                      {dict.students.offeredIn}: {r.languages.map((l) => l.toUpperCase()).join(", ")}
                    </span>
                    <ExternalLink href={r.url} newTabLabel={dict.a11y.opensInNewTab} className="font-semibold">
                      {dict.students.visit}
                      <span className="sr-only">: {t(r.title, locale)}</span>
                    </ExternalLink>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
