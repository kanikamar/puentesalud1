import { Scale } from "lucide-react";
import type { UIDictionary } from "@/lib/translations";

export function CorrelationNote({ dict }: { dict: UIDictionary }) {
  return (
    <aside aria-labelledby="correlation-title" className="flex gap-4 rounded-[var(--radius-card)] border-2 border-sage bg-white p-6">
      <Scale aria-hidden="true" className="h-8 w-8 shrink-0 text-teal" />
      <div>
        <h2 id="correlation-title" className="text-2xl">
          {dict.research.correlationTitle}
        </h2>
        <p className="mt-2 max-w-[75ch]">{dict.research.correlationBody}</p>
      </div>
    </aside>
  );
}
