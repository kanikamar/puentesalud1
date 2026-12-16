"use client";

import { Download, Printer } from "lucide-react";
import { useI18n } from "@/components/shared/i18n-provider";

/**
 * "Download or print" actions for a guide. Print uses the browser's print
 * dialog (with print styles that hide navigation); the text download builds
 * a plain .txt handout that can be shared by email or messaging apps.
 */
export function GuideActions({ filename, text }: { filename: string; text: string }) {
  const { dict } = useI18n();
  const download = () => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="no-print rounded-xl border border-sage-light bg-sage-50 p-5">
      <p className="font-semibold">{dict.navigation.download}</p>
      <p className="mt-1 text-sm text-muted-ink">{dict.navigation.downloadHint}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => window.print()} className="btn-primary">
          <Printer aria-hidden="true" className="h-5 w-5" /> {dict.common.print}
        </button>
        <button type="button" onClick={download} className="btn-secondary">
          <Download aria-hidden="true" className="h-5 w-5" /> {dict.navigation.downloadText}
        </button>
      </div>
    </div>
  );
}
