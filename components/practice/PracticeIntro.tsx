import { availableSigns } from "@/data/availableSigns";

type IntroSign = {
  id?: string;
  name: string;
  modelLabel: string;
  imagePath?: string;
};

type PracticeIntroProps = {
  title: string;
  signs: IntroSign[];
  kind: "lesson" | "test";
  onStart: () => void;
  starting?: boolean;
};

export default function PracticeIntro({
  title,
  signs,
  kind,
  onStart,
  starting = false,
}: PracticeIntroProps) {
  return (
    <div className="card">
      <h2 className="section-title">{title}</h2>

      <p className="lede mt-3">
        {kind === "test"
          ? `You will be shown ${signs.length} signs, one at a time, with 10 seconds each to perform them.`
          : `You will work through ${signs.length} signs, one at a time. There is no time limit, so take as long as you need.`}
      </p>

      <p className="muted mt-3 text-sm">
        Your camera turns on when you start. Video never leaves your device.
      </p>

      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {signs.map((sign, index) => {
          // Tests carry no image of their own, so fall back to the shared list.
          const imagePath =
            sign.imagePath ??
            availableSigns.find((item) => item.modelLabel === sign.modelLabel)
              ?.imagePath;

          return (
            <li
              key={sign.id ?? `${sign.modelLabel}-${index}`}
              className="rounded-[14px] border border-[var(--border)] p-3 text-center"
            >
              {imagePath && (
                <img
                  src={imagePath}
                  alt=""
                  className="mx-auto h-20 w-20 rounded-[10px] bg-[var(--surface-2)] object-contain"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              )}
              <div className="mt-3 text-2xl font-semibold">{sign.name}</div>
              <div className="faint text-xs">{sign.modelLabel}</div>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex flex-wrap gap-4">
        <button
          type="button"
          suppressHydrationWarning
          onClick={onStart}
          disabled={starting}
          className="btn btn-primary"
        >
          {starting
            ? "Getting ready…"
            : kind === "test"
              ? "Start test"
              : "Start lesson"}
        </button>
      </div>
    </div>
  );
}
