/**
 * Hero illustration: two speech bubbles (English and Spanish) joined by a
 * bridge, over a heart with a pulse line. Decorative but described for
 * screen readers via the `label` prop.
 */
export function HeroIllustration({ label, className }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 520 440" role="img" aria-label={label} className={className}>
      <defs>
        <linearGradient id="hero-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#DDE6DC" />
          <stop offset="1" stopColor="#EEF2EC" />
        </linearGradient>
      </defs>
      <circle cx="260" cy="220" r="200" fill="url(#hero-bg)" />
      <circle cx="260" cy="220" r="150" fill="none" stroke="#A8BBA8" strokeWidth="1.5" strokeDasharray="4 8" />

      {/* Bridge */}
      <path d="M70 300 C150 170 370 170 450 300" fill="none" stroke="#245B55" strokeWidth="10" strokeLinecap="round" />
      <path d="M60 300 H460" stroke="#245B55" strokeWidth="8" strokeLinecap="round" />
      {[120, 165, 210, 260, 310, 355, 400].map((x) => {
        // y of the arch at x (approximate the cubic with a parabola)
        const tt = (x - 70) / 380;
        const y = 300 - 4 * 0.75 * 130 * tt * (1 - tt) * 0.98;
        return <line key={x} x1={x} y1={y + 6} x2={x} y2={296} stroke="#245B55" strokeWidth="4" strokeLinecap="round" />;
      })}
      <path d="M40 330 Q260 360 480 330" fill="none" stroke="#A8BBA8" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
      <path d="M80 352 Q260 378 440 352" fill="none" stroke="#A8BBA8" strokeWidth="4" strokeLinecap="round" opacity="0.5" />

      {/* Left bubble — English */}
      <g>
        <rect x="40" y="88" width="150" height="74" rx="22" fill="#FFFFFF" stroke="#245B55" strokeWidth="3" />
        <path d="M86 160 L74 186 L106 162 Z" fill="#FFFFFF" stroke="#245B55" strokeWidth="3" strokeLinejoin="round" />
        <rect x="82" y="158" width="28" height="6" fill="#FFFFFF" />
        <text x="115" y="134" textAnchor="middle" fontFamily="var(--font-fraunces), Georgia, serif" fontSize="30" fontWeight="600" fill="#26332F">
          Health
        </text>
      </g>

      {/* Right bubble — Spanish */}
      <g>
        <rect x="330" y="60" width="150" height="74" rx="22" fill="#245B55" />
        <path d="M434 132 L448 158 L414 134 Z" fill="#245B55" />
        <text x="405" y="106" textAnchor="middle" fontFamily="var(--font-fraunces), Georgia, serif" fontSize="30" fontWeight="600" fill="#F7F5EF">
          Salud
        </text>
      </g>

      {/* Heart with pulse */}
      <g transform="translate(260 190)">
        <path
          d="M0 42 C-48 10 -58 -22 -38 -40 C-22 -54 -6 -46 0 -32 C6 -46 22 -54 38 -40 C58 -22 48 10 0 42 Z"
          fill="#FFFFFF"
          stroke="#245B55"
          strokeWidth="3.5"
        />
        <path d="M-40 -6 H-16 L-8 -22 L2 12 L10 -10 L16 -6 H40" fill="none" stroke="#245B55" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Small accents */}
      <circle cx="440" cy="250" r="8" fill="#A8BBA8" />
      <circle cx="80" cy="230" r="6" fill="#A8BBA8" />
      <circle cx="470" cy="200" r="4" fill="#245B55" />
    </svg>
  );
}
