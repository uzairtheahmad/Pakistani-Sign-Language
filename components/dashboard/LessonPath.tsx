"use client";

import Link from "next/link";
import { FaCamera, FaCheck, FaLock, FaStar } from "react-icons/fa";

export type StepStatus = "done" | "current" | "open" | "locked";

export type PathStep = {
  key: string;
  kind: "lesson" | "test";
  title: string;
  href: string;
  status: StepStatus;
};

/** Distance between node centres, in px. */
const SPACING = 132;
/** Horizontal position of each node as a % of the path's width: a gentle zigzag. */
const ZIGZAG = [50, 70, 50, 30];

const nodeStyles: Record<
  StepStatus,
  { background: string; ledge: string; color: string }
> = {
  done: { background: "#2FB35A", ledge: "#1E8A41", color: "#ffffff" },
  current: { background: "var(--accent)", ledge: "var(--accent-deep)", color: "#ffffff" },
  open: { background: "var(--background)", ledge: "var(--border-strong)", color: "var(--accent)" },
  locked: { background: "var(--locked)", ledge: "var(--locked-deep)", color: "var(--locked-ink)" },
};

function StepIcon({ step }: { step: PathStep }) {
  if (step.status === "done") return <FaCheck size={26} />;
  if (step.status === "locked") return <FaLock size={20} />;
  if (step.kind === "test") return <FaCamera size={26} />;
  return <FaStar size={28} />;
}

function statusLabel(status: StepStatus) {
  if (status === "done") return "complete";
  if (status === "current") return "up next";
  if (status === "locked") return "locked";
  return "open";
}

/**
 * The winding lesson map. Nodes sit on a zigzag; the dotted trail is an SVG
 * drawn in the same coordinates (x in %, y in px) so it always lines up.
 */
export default function LessonPath({ steps }: { steps: PathStep[] }) {
  const height = steps.length * SPACING;
  const points = steps.map((_, index) => ({
    x: ZIGZAG[index % ZIGZAG.length],
    y: index * SPACING + 44,
  }));

  const trail = points
    .map((point, index) => {
      if (index === 0) return `M ${point.x} ${point.y}`;
      const previous = points[index - 1];
      const midY = (previous.y + point.y) / 2;
      return `C ${previous.x} ${midY}, ${point.x} ${midY}, ${point.x} ${point.y}`;
    })
    .join(" ");

  return (
    <ol
      className="relative mx-auto w-full max-w-[440px] list-none p-0"
      style={{ height }}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full overflow-visible"
        viewBox={`0 0 100 ${height}`}
        preserveAspectRatio="none"
      >
        <path
          d={trail}
          fill="none"
          stroke="var(--meadow-path)"
          strokeWidth={20}
          strokeLinecap="round"
          strokeDasharray="1 30"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {steps.map((step, index) => {
        const point = points[index];
        const style = nodeStyles[step.status];
        const locked = step.status === "locked";
        const node = (
          <span
            className="flex h-[70px] w-[88px] items-center justify-center rounded-full transition group-hover:-translate-y-0.5 group-active:translate-y-1"
            style={{
              background: style.background,
              color: style.color,
              boxShadow: `0 8px 0 ${style.ledge}`,
              border:
                step.status === "open" ? "3px solid var(--accent)" : undefined,
            }}
          >
            <StepIcon step={step} />
          </span>
        );

        return (
          <li
            key={step.key}
            className="absolute flex -translate-x-1/2 flex-col items-center"
            style={{ left: `${point.x}%`, top: point.y - 35 }}
          >
            {step.status === "current" && (
              <>
                <span
                  aria-hidden="true"
                  className="sky-ping pointer-events-none absolute top-0 h-[70px] w-[88px] rounded-full bg-[var(--accent)] opacity-30"
                />
                <span className="sky-bob absolute -top-11 left-[58%] whitespace-nowrap rounded-[14px] bg-[#FF9F43] px-3 py-1.5 font-[family-name:var(--font-heading)] text-[15px] font-semibold text-[var(--ink)] shadow-[0_4px_0_#D97A1E]">
                  You&apos;re here!
                </span>
              </>
            )}

            {locked ? (
              <span aria-label={`${step.title}, locked`} role="img">
                {node}
              </span>
            ) : (
              <Link
                href={step.href}
                className="group relative rounded-full"
                aria-label={`${step.title}, ${statusLabel(step.status)}`}
              >
                {node}
              </Link>
            )}

            <span
              className="mt-3.5 whitespace-nowrap rounded-full bg-[var(--background)] px-3 py-0.5 text-sm font-extrabold"
              style={{ color: locked ? "var(--muted)" : "var(--text)" }}
            >
              {step.title}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
