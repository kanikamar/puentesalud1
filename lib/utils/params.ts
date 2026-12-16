import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/translations/config";

/** Resolve and validate the `[locale]` route param, 404-ing on unknown locales. */
export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}
