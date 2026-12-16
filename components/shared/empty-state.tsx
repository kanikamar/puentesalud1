import { SearchX } from "lucide-react";
import type { ReactNode } from "react";

export function EmptyState({ message, action }: { message: string; action?: ReactNode }) {
  return (
    <div role="status" className="card flex flex-col items-center gap-3 px-6 py-12 text-center">
      <SearchX aria-hidden="true" className="h-10 w-10 text-muted" />
      <p className="text-lg text-muted-ink">{message}</p>
      {action}
    </div>
  );
}
