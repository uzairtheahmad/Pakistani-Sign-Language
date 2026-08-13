type ProtectedCardProps = {
  title: string;
  subtitle: string;
  locked?: boolean;
  completed?: boolean;
  status?: string;
  onClick: () => void;
};

export default function ProtectedCard({
  title,
  subtitle,
  locked = false,
  completed = false,
  status,
  onClick,
}: ProtectedCardProps) {
  return (
    <button
      type="button"
      suppressHydrationWarning
      disabled={locked}
      onClick={onClick}
      className="card-interactive w-full"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="section-title">{title}</h3>
        {(completed || locked) && (
          <span className="tag">{locked ? "Locked" : "Completed"}</span>
        )}
      </div>

      <p className="muted mt-2 text-sm">{subtitle}</p>

      {status && <p className="faint mt-3 text-sm">{status}</p>}
    </button>
  );
}
