import { CircleAlert, BadgeCheck } from "lucide-react";
import type { ReviewStatus } from "@/types/content";
import type { UIDictionary } from "@/lib/translations";
import { cn } from "@/lib/utils/cn";

export function ReviewBadge({ status, dict, className }: { status: ReviewStatus; dict: UIDictionary; className?: string }) {
  const pending = status === "sample-pending-review";
  const Icon = pending ? CircleAlert : BadgeCheck;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold",
        pending ? "bg-warn-50 text-warn" : "bg-teal-50 text-teal",
        className,
      )}
    >
      <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
      {dict.review[status]}
    </span>
  );
}
