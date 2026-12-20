import Link from "next/link";

/** The raised-hand glyph used in the logo tile. Inherits colour via currentColor. */
export function HandGlyph({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 11V5a1.5 1.5 0 0 1 3 0v5" />
      <path d="M10 10V3.5a1.5 1.5 0 0 1 3 0V10" />
      <path d="M13 10V5a1.5 1.5 0 0 1 3 0v6" />
      <path d="M16 11V8.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-2.7L3.6 14.6a1.5 1.5 0 0 1 2.3-1.9L7 14" />
    </svg>
  );
}

type SkyMarkProps = {
  href: string;
  /** "onSky" sits on the blue landing hero; "onSurface" on normal app chrome. */
  variant?: "onSky" | "onSurface";
  showTagline?: boolean;
};

/** Logo: a chunky tile with the hand glyph, plus the PSL wordmark. */
export default function SkyMark({
  href,
  variant = "onSurface",
  showTagline = true,
}: SkyMarkProps) {
  const onSky = variant === "onSky";

  return (
    <Link href={href} className="flex items-center gap-3">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px]"
        style={
          onSky
            ? { background: "#ffffff", color: "var(--sky)", boxShadow: "0 4px 0 var(--sky-deep)" }
            : { background: "var(--accent)", color: "#ffffff", boxShadow: "0 4px 0 var(--accent-deep)" }
        }
      >
        <HandGlyph size={24} />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-[family-name:var(--font-heading)] text-2xl font-bold">
          PSL
        </span>
        {showTagline && (
          <span
            className="text-[11px] font-extrabold uppercase tracking-[0.08em]"
            style={{ color: onSky ? "#ffffff" : "var(--muted)" }}
          >
            Pakistan Sign Language
          </span>
        )}
      </span>
    </Link>
  );
}
