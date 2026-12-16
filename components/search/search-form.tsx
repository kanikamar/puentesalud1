"use client";

import { Search } from "lucide-react";
import { useI18n } from "@/components/shared/i18n-provider";
import { localePath } from "@/lib/translations";
import { cn } from "@/lib/utils/cn";

/**
 * Site search form. A plain GET form, so it works even before JavaScript
 * loads; results are rendered by the /[locale]/search page.
 */
export function SearchForm({ id, defaultValue, className, size = "md" }: { id: string; defaultValue?: string; className?: string; size?: "md" | "lg" }) {
  const { locale, dict } = useI18n();
  return (
    <form role="search" action={localePath(locale, "/search")} method="get" className={cn("relative", className)}>
      <label htmlFor={id} className="sr-only">
        {dict.search.label}
      </label>
      <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-muted" />
      <input
        id={id}
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder={dict.search.placeholder}
        autoComplete="off"
        className={cn("input pr-24 pl-11", size === "lg" && "min-h-14 text-lg")}
      />
      <button type="submit" className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded-full bg-teal px-4 py-1.5 text-sm font-semibold text-white hover:bg-teal-dark">
        {dict.search.submit}
      </button>
    </form>
  );
}
