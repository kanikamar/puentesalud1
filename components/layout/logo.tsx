/** Puente Salud wordmark: a bridge arc over a pulse line. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className={className}>
      <rect width="48" height="48" rx="12" fill="#245B55" />
      <path d="M8 31c4.5-10 11-15 16-15s11.5 5 16 15" fill="none" stroke="#F7F5EF" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 31v-5M20 31v-9M28 31v-9M34 31v-5" stroke="#A8BBA8" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M6 35h11l2.5-4 3 7 3-10 2.5 7H42" fill="none" stroke="#F7F5EF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Wordmark({ tagline }: { tagline?: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.45rem] font-semibold tracking-tight text-charcoal">
          Puente <span className="text-teal">Salud</span>
        </span>
        {tagline && <span className="mt-1 hidden text-xs font-semibold text-muted-ink sm:block">{tagline}</span>}
      </span>
    </span>
  );
}
