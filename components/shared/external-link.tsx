import { ExternalLink as ExternalIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/** Link to an external site: opens in a new tab and announces that to screen readers. */
export function ExternalLink({
  href,
  children,
  className,
  newTabLabel,
  showIcon = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  newTabLabel: string;
  showIcon?: boolean;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn("print-url", className)}>
      {children}
      {showIcon && <ExternalIcon aria-hidden="true" className="ml-1 inline h-3.5 w-3.5 align-baseline" />}
      <span className="sr-only"> {newTabLabel}</span>
    </a>
  );
}
