import { CalendarDays } from "lucide-react";
import type { Governance } from "@/types/content";
import { formatDate, type Locale, type UIDictionary } from "@/lib/translations";
import { ReviewBadge } from "./review-badge";

/** Publication date, last-reviewed date, and review status for dated content. */
export function ContentMeta({ item, dict, locale }: { item: Governance; dict: UIDictionary; locale: Locale }) {
  return (
    <div className="mt-6 space-y-3">
      <dl className="flex flex-wrap gap-x-6 gap-y-1 text-[0.95rem] text-muted-ink">
        <div className="flex items-center gap-1.5">
          <CalendarDays aria-hidden="true" className="h-4 w-4" />
          <dt>{dict.common.published}:</dt>
          <dd>
            <time dateTime={item.publishedAt}>{formatDate(item.publishedAt, locale)}</time>
          </dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt>{dict.common.lastReviewed}:</dt>
          <dd>
            <time dateTime={item.lastReviewedAt}>{formatDate(item.lastReviewedAt, locale)}</time>
          </dd>
        </div>
      </dl>
      <ReviewBadge status={item.reviewStatus} dict={dict} />
      {item.reviewStatus === "sample-pending-review" && (
        <p className="max-w-3xl text-[0.95rem] text-muted-ink">{dict.review.sampleExplainer}</p>
      )}
    </div>
  );
}
