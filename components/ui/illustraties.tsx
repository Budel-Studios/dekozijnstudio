/**
 * Flat brand illustrations (own work, no photos). One orange thing per image.
 * Decorative: the text next to them says everything that matters.
 */
type Props = { className?: string };
const ink = "var(--color-ink)";
const accent = "var(--color-accent)";
const sky = "var(--color-sky)";
const butter = "var(--color-butter)";

/** Lit window with a cat and a plant on the sill (contact section). */
export function RaamMetKat({ className }: Props) {
  return (
    <svg viewBox="0 0 656 620" aria-hidden focusable="false" className={className}>
      <rect x="38" y="4" width="580" height="600" rx="64" fill="#fff" />
      <rect x="70" y="36" width="516" height="536" rx="36" fill={butter} />
      <rect x="316" y="36" width="24" height="536" fill="#fff" />
      <rect y="580" width="656" height="36" rx="18" fill="#fff" />
      <g transform="translate(128 388) scale(1.02)">
        <path fill={ink} d="M20 190V95Q20 70 12 50L10 4Q10-4 17 2L42 26Q56 22 70 26L95 2Q102-4 102 4L100 50Q96 66 108 84Q134 118 134 190Z" />
        <path d="M128 176H168Q186 176 186 158V118" fill="none" stroke={ink} strokeWidth="17" strokeLinecap="round" />
      </g>
      <g transform="translate(400 388)">
        <path fill={ink} d="M62 96Q10 84 6 20Q52 26 62 96ZM62 96Q40 40 66-10Q92 40 62 96ZM62 96Q74 30 120 22Q116 84 62 96Z" />
        <path fill={accent} d="M12 90H114Q121 90 120 97L108 182Q106 192 96 192H30Q20 192 18 182L6 97Q5 90 12 90Z" />
      </g>
    </svg>
  );
}

/** Closed window, and still the curtain blows. */
export function RaamTocht({ className }: Props) {
  return (
    <svg viewBox="0 0 400 300" aria-hidden focusable="false" className={className}>
      <rect x="160" y="24" width="230" height="256" rx="34" fill="#fff" />
      <rect x="178" y="42" width="194" height="220" rx="18" fill={butter} />
      <rect x="268" y="42" width="14" height="220" fill="#fff" />
      <rect x="277" y="146" width="34" height="12" rx="6" fill={ink} />
      <rect x="142" y="270" width="258" height="18" rx="9" fill="#fff" />
      <path fill={accent} d="M178 20H274Q262 82 198 112Q112 150 88 192Q68 226 4 232Q14 190 62 152Q132 104 178 20Z" />
      <rect x="140" y="10" width="260" height="15" rx="7.5" fill={ink} />
    </svg>
  );
}

/** A front door that sticks in its frame. */
export function KlemmendeDeur({ className }: Props) {
  return (
    <svg viewBox="0 0 400 300" aria-hidden focusable="false" className={className}>
      <path fill="#fff" d="M130 300V34Q130 12 152 12H368Q390 12 390 34V300Z" />
      <path fill={ink} d="M148 300V42Q148 30 160 30H360Q372 30 372 42V300Z" />
      <g transform="rotate(3 260 160)">
        <rect x="152" y="38" width="218" height="300" rx="10" fill="var(--color-peach)" />
        <rect x="178" y="64" width="76" height="92" rx="10" fill={sky} />
        <rect x="266" y="64" width="76" height="92" rx="10" fill={sky} />
        <rect x="178" y="186" width="164" height="150" rx="10" fill="#ffc3a8" />
        <path fill="none" stroke={accent} strokeWidth="13" strokeLinecap="round" d="M330 214V190H358" />
      </g>
    </svg>
  );
}

/** Window with a price tag on the handle: every part on its own line, no amounts. */
export function RaamMetPrijs({ className }: Props) {
  return (
    <svg viewBox="0 0 400 300" aria-hidden focusable="false" className={className}>
      <rect x="160" y="14" width="230" height="270" rx="34" fill="#fff" />
      <rect x="178" y="32" width="194" height="234" rx="18" fill={sky} />
      <rect x="268" y="32" width="14" height="234" fill="#fff" />
      <rect x="142" y="272" width="258" height="18" rx="9" fill={ink} />
      <rect x="269" y="104" width="12" height="44" rx="6" fill={ink} />
      <path d="M275 138Q262 156 236 158" stroke={ink} strokeWidth="3.5" fill="none" />
      <path fill={accent} d="M46 146H222Q254 146 254 176V226Q254 248 232 248H32Q10 248 10 226V182Q10 172 16 165L28 152Q36 146 46 146Z" />
      <circle cx="238" cy="162" r="6" fill="#fff" />
      <g stroke={ink} strokeWidth="9" strokeLinecap="round">
        <path d="M34 178H124M34 200H148M34 222H104M206 200H218M206 222H218M206 178H210" />
      </g>
    </svg>
  );
}
