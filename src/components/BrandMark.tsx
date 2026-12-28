import Link from "next/link";

interface BrandMarkProps {
  tone?: "cream" | "ink";
  compact?: boolean;
  size?: number;
  asLink?: boolean;
  className?: string;
}

const GLOBE_PATH =
  "M178 364A522 528 0 0 1 925 202C752 278 430 350 178 364Z M150 419C417 407 776 343 980 249A522 528 0 0 1 1084 872C824 881 505 932 293 1028A522 528 0 0 1 150 419Z M152 447H352L449 664L551 447H703L805 664L902 447H1102L893 862H732L627 641L522 862H361Z M349 1072C546 993 801 939 1050 927A522 528 0 0 1 349 1072Z";

export function BrandGlobe({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="99 98 1056 1064"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path fillRule="evenodd" d={GLOBE_PATH} />
    </svg>
  );
}

/**
 * WORLDBUILDING lockup using the exact standalone globe-W symbol.
 * Wordmark cap height is 38% of globe diameter; gap is 20% of globe diameter.
 */
export function BrandMark({
  tone = "cream",
  compact = false,
  size = 24,
  asLink = true,
  className = "",
}: BrandMarkProps) {
  const color = tone === "cream" ? "var(--cream)" : "var(--ink)";
  const gap = Math.round(size * 0.2 * 10) / 10;
  // Approximate Inter Bold cap height ratio (~0.727) so cap height = 0.38 * globe diameter
  const fontSize = Math.round(((size * 0.38) / 0.727) * 100) / 100;

  const inner = (
    <span
      className={`brand-mark ${className}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: compact ? 0 : `${gap}px`,
        color,
        lineHeight: 1,
      }}
    >
      <BrandGlobe size={size} />
      {!compact && (
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 700,
            fontSize: `${fontSize}px`,
            letterSpacing: "-0.03em",
            textTransform: "uppercase",
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          WORLDBUILDING
        </span>
      )}
    </span>
  );

  if (!asLink) return inner;

  return (
    <Link
      href="/"
      aria-label="WORLDBUILDING home"
      style={{
        display: "inline-flex",
        alignItems: "center",
        minHeight: "44px",
        textDecoration: "none",
      }}
    >
      {inner}
    </Link>
  );
}
