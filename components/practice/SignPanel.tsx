type SignPanelProps = {
  name: string;
  meaning?: string;
  imagePath?: string;
  label?: string;
  /** Rendered under the copy: the countdown on tests, nothing on lessons. */
  footer?: React.ReactNode;
};

export default function SignPanel({
  name,
  meaning,
  imagePath,
  label = "Perform this sign",
  footer,
}: SignPanelProps) {
  return (
    <section className="card">
      <p className="faint text-xs uppercase tracking-[0.14em]">{label}</p>

      {/* object-contain, not cover: the source images are portrait and the box
          is landscape, so cropping to fill cut away most of the hand. */}
      {imagePath && (
        <div className="mt-4 h-72 w-full overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface)]">
          <img
            src={imagePath}
            alt={`The sign for ${name}`}
            className="h-full w-full object-contain"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        </div>
      )}

      <h2 className="mt-6 text-4xl">{name}</h2>

      {meaning && <p className="lede mt-3">{meaning}</p>}

      {footer && <div className="mt-8">{footer}</div>}
    </section>
  );
}
