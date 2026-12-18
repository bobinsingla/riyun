/** Royal decorative pieces: an ornate divider and a gold corner frame. */

export function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 240 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M0 12 H84 M156 12 H240" />
      <path d="M84 12 C92 2 100 2 104 9 C106 13 102 16 99 14" />
      <path d="M156 12 C148 2 140 2 136 9 C134 13 138 16 141 14" />
      <path d="M84 12 C92 22 100 22 104 15" />
      <path d="M156 12 C148 22 140 22 136 15" />
      <path d="M120 3 L129 12 L120 21 L111 12Z" fill="currentColor" />
      <circle cx="107" cy="12" r="1.4" fill="currentColor" />
      <circle cx="133" cy="12" r="1.4" fill="currentColor" />
    </svg>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 90 90"
      className={`absolute h-16 w-16 sm:h-24 sm:w-24 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M2 88 V22 Q2 2 22 2 H88" />
      <path d="M10 88 V26 Q10 10 26 10 H88" strokeOpacity="0.5" />
      <path d="M22 22 Q40 22 40 40 Q40 54 28 54" />
      <path d="M22 22 Q22 40 40 40" strokeOpacity="0.6" />
      <circle cx="2" cy="2" r="3.5" fill="currentColor" />
      <path d="M60 2 L66 8 L60 14 L54 8Z" fill="currentColor" />
      <path d="M2 60 L8 66 L2 72 L-4 66Z" fill="currentColor" />
    </svg>
  );
}

/** Thin gold border with ornate corners. Colour follows the text colour you pass in className. */
export function CornerFrame({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-3 sm:inset-6 ${className}`}>
      <div className="absolute inset-0 border border-current opacity-50" />
      <Corner className="left-0 top-0" />
      <Corner className="right-0 top-0 rotate-90" />
      <Corner className="bottom-0 right-0 rotate-180" />
      <Corner className="bottom-0 left-0 -rotate-90" />
    </div>
  );
}
