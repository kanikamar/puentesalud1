"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
import { useI18n } from "@/components/shared/i18n-provider";
import { localePath } from "@/lib/translations";
import { SearchForm } from "@/components/search/search-form";

export default function NotFound() {
  const { locale, dict } = useI18n();
  return (
    <div className="container-page flex flex-col items-center py-20 text-center">
      <Compass aria-hidden="true" className="h-14 w-14 text-teal" />
      <h1 className="mt-6 text-4xl">{dict.errors.notFoundTitle}</h1>
      <p className="mt-3 max-w-xl text-lg text-muted-ink">{dict.errors.notFoundBody}</p>
      <SearchForm id="notfound-search" className="mt-8 w-full max-w-md" />
      <Link href={localePath(locale)} className="btn-primary mt-6">
        {dict.errors.goHome}
      </Link>
    </div>
  );
}
