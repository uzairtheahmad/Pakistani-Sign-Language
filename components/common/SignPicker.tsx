"use client";

import { useEffect, useState } from "react";
import { availableSigns } from "@/data/availableSigns";

export const MIN_SIGNS = 5;

type SignPickerProps = {
  open: boolean;
  title: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: (signIds: string[]) => void;
};

export default function SignPicker({
  open,
  title,
  confirmLabel,
  onCancel,
  onConfirm,
}: SignPickerProps) {
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    if (!open) setSelected([]);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onCancel();
    }

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onCancel]);

  if (!open) return null;

  const remaining = MIN_SIGNS - selected.length;

  function toggle(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--overlay)] px-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="animate-dialog w-full max-w-3xl rounded-[14px] border border-[var(--border)] bg-[var(--background)] p-6"
      >
        <h2 className="text-xl font-semibold tracking-[-0.02em]">{title}</h2>

        <p className="faint mt-1 text-sm">
          {selected.length} selected
          {remaining > 0 && ` (choose ${remaining} more)`}
        </p>

        <div className="mt-6 max-h-[55vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {availableSigns.map((sign) => {
              const isSelected = selected.includes(sign.id);

              return (
                <button
                  key={sign.id}
                  type="button"
                  suppressHydrationWarning
                  aria-pressed={isSelected}
                  onClick={() => toggle(sign.id)}
                  className="rounded-[14px] border p-3 text-center transition"
                  style={{
                    borderColor: isSelected ? "var(--accent)" : "var(--border)",
                    background: isSelected ? "var(--surface)" : "transparent",
                  }}
                >
                  <img
                    src={sign.imagePath}
                    alt=""
                    className="mx-auto h-16 w-16 rounded-[10px] bg-[var(--surface-2)] object-contain"
                  />
                  <div className="mt-2 text-lg font-semibold">{sign.name}</div>
                  <div className="faint text-xs">{sign.modelLabel}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            suppressHydrationWarning
            onClick={onCancel}
            className="btn btn-sm"
          >
            Cancel
          </button>

          <button
            type="button"
            suppressHydrationWarning
            disabled={selected.length < MIN_SIGNS}
            onClick={() => onConfirm(selected)}
            className="btn btn-sm btn-primary"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
