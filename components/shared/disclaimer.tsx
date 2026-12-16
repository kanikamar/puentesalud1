import { Info } from "lucide-react";
import type { UIDictionary } from "@/lib/translations";
import { cn } from "@/lib/utils/cn";

/** Visible medical disclaimer: education only, not personal medical advice. */
export function Disclaimer({ dict, className }: { dict: UIDictionary; className?: string }) {
  return (
    <aside
      aria-label={dict.disclaimer.title}
      className={cn("flex gap-3 rounded-xl border-l-4 border-teal bg-teal-50 p-4 text-[0.98rem]", className)}
    >
      <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
      <div>
        <p className="font-semibold text-charcoal">{dict.disclaimer.title}</p>
        <p className="mt-1 text-charcoal">{dict.disclaimer.body}</p>
      </div>
    </aside>
  );
}
