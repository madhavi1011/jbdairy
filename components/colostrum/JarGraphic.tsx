interface JarGraphicProps {
  className?: string;
}

/**
 * Placeholder jar (SVG) for 2D contexts (product cards) — no studio photography
 * exists yet. Swap for a real shot via next/image once available; this is the only
 * place the 2D jar artwork is defined, so the swap is a one-line change.
 */
export function JarGraphic({ className }: JarGraphicProps) {
  return (
    <svg viewBox="0 0 220 300" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="jarBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--cp-bg)" />
          <stop offset="100%" stopColor="var(--cp-bg)" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      {/* Lid */}
      <rect x="55" y="20" width="110" height="34" rx="10" fill="var(--cp-primary)" />
      <rect x="50" y="46" width="120" height="16" rx="8" fill="var(--cp-primary)" fillOpacity="0.85" />

      {/* Body */}
      <rect
        x="40"
        y="62"
        width="140"
        height="210"
        rx="26"
        fill="url(#jarBody)"
        stroke="var(--cp-secondary)"
        strokeOpacity="0.25"
        strokeWidth="2"
      />

      {/* Label band */}
      <rect x="40" y="150" width="140" height="60" fill="var(--cp-secondary)" fillOpacity="0.92" />
      <text
        x="110"
        y="176"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        letterSpacing="2"
        fill="var(--cp-bg)"
      >
        PURE
      </text>
      <text x="110" y="194" textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="var(--cp-bg)" fillOpacity="0.85">
        COLOSTRUM
      </text>
    </svg>
  );
}
