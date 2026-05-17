type ProtectedCardProps = {
  title: string;
  subtitle: string;
  locked?: boolean;
  completed?: boolean;
  onClick: () => void;
};

export default function ProtectedCard({
  title,
  subtitle,
  locked = false,
  completed = false,
  onClick,
}: ProtectedCardProps) {
  return (
    <div
      onClick={() => {
        if (!locked) onClick();
      }}
      className={`rounded-[var(--radius-lg)] border bg-surface p-5 transition ${
        locked
          ? "cursor-not-allowed border-border opacity-60"
          : "cursor-pointer border-border hover:-translate-y-px hover:border-accent hover:shadow-[var(--shadow-card)]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold tracking-tight text-fg">
          {title}
        </h3>
        <span className="text-sm font-medium text-fg-muted">
          {completed ? "✓" : locked ? "🔒" : ""}
        </span>
      </div>

      <p className="mt-1 text-sm leading-relaxed text-fg-body">{subtitle}</p>
    </div>
  );
}
