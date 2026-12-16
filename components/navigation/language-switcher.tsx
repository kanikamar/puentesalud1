"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeLabels, LOCALE_COOKIE, switchLocalePath } from "@/lib/translations";
import { useI18n } from "@/components/shared/i18n-provider";
import { cn } from "@/lib/utils/cn";

/**
 * EN | ES toggle. Keeps the visitor on the same page (and preserves query
 * string and hash, e.g. active search filters) in the other language, and
 * remembers the choice in a cookie for future visits.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, dict } = useI18n();
  const pathname = usePathname() ?? `/${locale}`;

  return (
    <nav aria-label={dict.a11y.languageSwitcher} className={className}>
      <ul className="flex items-center rounded-full border-2 border-sage bg-white p-0.5">
        {locales.map((l) => {
          const active = l === locale;
          const href = switchLocalePath(pathname, l);
          return (
            <li key={l}>
              <Link
                href={href}
                hrefLang={localeLabels[l].htmlLang}
                lang={localeLabels[l].htmlLang}
                aria-current={active ? "true" : undefined}
                scroll={false}
                onClick={(e) => {
                  document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
                  const extra = window.location.search + window.location.hash;
                  if (extra && !active) {
                    e.preventDefault();
                    window.location.assign(href + extra);
                  }
                }}
                className={cn(
                  "flex min-h-9 min-w-11 items-center justify-center rounded-full px-3 text-sm font-bold no-underline transition-colors",
                  active ? "bg-teal text-white" : "text-charcoal hover:bg-teal-50",
                )}
              >
                <span aria-hidden="true">{localeLabels[l].short}</span>
                <span className="sr-only">
                  {localeLabels[l].name}
                  {active ? ` (${dict.a11y.currentLanguage})` : ""}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
