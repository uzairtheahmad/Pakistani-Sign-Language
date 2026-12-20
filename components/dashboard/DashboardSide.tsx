import Link from "next/link";
import type { IconType } from "react-icons";
import { FaCamera, FaClone, FaRunning, FaVideo } from "react-icons/fa";

/** Circular "how far along am I" meter. */
export function ProgressRing({
  done,
  total,
}: {
  done: number;
  total: number;
}) {
  const percent = total ? Math.round((done / total) * 100) : 0;
  const circumference = 2 * Math.PI * 42;

  return (
    <div className="relative h-[132px] w-[132px] shrink-0">
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full -rotate-90"
        role="img"
        aria-label={`${percent}% of lessons and tests complete`}
      >
        <circle cx="50" cy="50" r="42" fill="none" stroke="var(--surface-2)" strokeWidth="12" />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - percent / 100)}
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-[family-name:var(--font-heading)] text-3xl font-bold">
        {percent}%
      </span>
    </div>
  );
}

type PracticeCard = {
  title: string;
  text: string;
  href: string;
  icon: IconType;
  /** Base hue; the card mixes its own soft background and ledge from it. */
  hue: string;
};

const practiceCards: PracticeCard[] = [
  {
    title: "Take a test",
    text: "Sign to the camera, get a score",
    href: "/evaluation",
    icon: FaCamera,
    hue: "#FF9F43",
  },
  {
    title: "Sign Match",
    text: "Pair each sign with its letter",
    href: "/sign-match",
    icon: FaClone,
    hue: "#7B5CE6",
  },
  {
    title: "Runway",
    text: "Jump for sign cards, dodge blocks",
    href: "/runway",
    icon: FaRunning,
    hue: "#14A3B8",
  },
  {
    title: "Video tutorials",
    text: "Alphabets, fruits, birds and more",
    href: "/tutorials",
    icon: FaVideo,
    hue: "#E0457B",
  },
];

export function PracticeCards() {
  return (
    <div className="flex flex-col gap-4">
      {practiceCards.map(({ title, text, href, icon: Icon, hue }) => (
        <Link
          key={href}
          href={href}
          className="lift flex items-center justify-between gap-3 rounded-[24px] border-2 px-5 py-4 active:translate-y-1"
          style={{
            background: `color-mix(in srgb, ${hue} 16%, var(--background))`,
            borderColor: `color-mix(in srgb, ${hue} 35%, var(--background))`,
            boxShadow: `0 5px 0 color-mix(in srgb, ${hue} 45%, var(--background))`,
          }}
        >
          <span>
            <span className="block font-[family-name:var(--font-heading)] text-xl font-semibold">
              {title}
            </span>
            <span className="muted text-sm font-bold">{text}</span>
          </span>
          <span
            className="nudge flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white"
            style={{ background: `color-mix(in srgb, ${hue} 80%, #1b2a4a)` }}
          >
            <Icon aria-hidden="true" size={20} />
          </span>
        </Link>
      ))}
    </div>
  );
}
