import type { Reference } from "@/types/content";
import type { Locale, UIDictionary } from "@/lib/translations";
import { ExternalLink } from "./external-link";

export function ReferenceList({
  references,
  dict,
  headingId = "references",
  title,
}: {
  references: Reference[];
  dict: UIDictionary;
  locale: Locale;
  headingId?: string;
  title?: string;
}) {
  if (references.length === 0) return null;
  return (
    <section aria-labelledby={headingId} className="mt-10 border-t border-sage-light pt-8">
      <h2 id={headingId} className="text-2xl">
        {title ?? dict.common.references}
      </h2>
      <ol className="mt-4 list-decimal space-y-3 pl-6 text-[0.98rem]">
        {references.map((r) => (
          <li key={r.url}>
            <span className="font-semibold">{r.organization}.</span>{" "}
            <ExternalLink href={r.url} newTabLabel={dict.a11y.opensInNewTab}>
              {r.title}
            </ExternalLink>{" "}
            <span className="text-muted-ink">({dict.common.sourceLanguage[r.language]})</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
