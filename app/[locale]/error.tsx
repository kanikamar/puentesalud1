"use client";

import { useEffect } from "react";
import { TriangleAlert } from "lucide-react";
import { useI18n } from "@/components/shared/i18n-provider";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { dict } = useI18n();
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div role="alert" className="container-page flex flex-col items-center py-20 text-center">
      <TriangleAlert aria-hidden="true" className="h-14 w-14 text-warn" />
      <h1 className="mt-6 text-4xl">{dict.errors.errorTitle}</h1>
      <p className="mt-3 max-w-xl text-lg text-muted-ink">{dict.errors.errorBody}</p>
      <button type="button" onClick={reset} className="btn-primary mt-8">
        {dict.errors.retry}
      </button>
    </div>
  );
}
