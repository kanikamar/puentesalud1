import type { Metadata } from "next";
import { locales, type Locale } from "@/lib/translations/config";
import { getDictionary } from "@/lib/translations";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Build page metadata with hreflang alternates for every locale. */
export function pageMetadata(locale: Locale, path: string, title: string, description?: string): Metadata {
  const dict = getDictionary(locale);
  const clean = path === "/" ? "" : path;
  return {
    title,
    description: description ?? dict.meta.description,
    alternates: {
      canonical: `/${locale}${clean}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}${clean}`])),
    },
    openGraph: {
      title: `${title} · ${dict.meta.siteName}`,
      description: description ?? dict.meta.description,
      locale: locale === "es" ? "es_US" : "en_US",
      siteName: dict.meta.siteName,
      type: "website",
    },
  };
}
