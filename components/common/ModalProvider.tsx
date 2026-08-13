"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

export type ModalVariant = "info" | "success" | "error" | "warning";

type ModalOptions = {
  title?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
};

type ModalRequest = {
  key: number;
  variant: ModalVariant;
  message: string;
  title: string;
  confirmLabel: string;
  cancelLabel?: string;
  destructive: boolean;
  resolve: (value: boolean) => void;
};

type ModalContextValue = {
  alert: (message: string, options?: ModalOptions) => Promise<void>;
  success: (message: string, options?: ModalOptions) => Promise<void>;
  error: (message: string, options?: ModalOptions) => Promise<void>;
  info: (message: string, options?: ModalOptions) => Promise<void>;
  confirm: (message: string, options?: ModalOptions) => Promise<boolean>;
};

const ModalContext = createContext<ModalContextValue | null>(null);

const DEFAULT_TITLES: Record<ModalVariant, string> = {
  info: "Just so you know",
  success: "Done",
  error: "Something went wrong",
  warning: "Please confirm",
};

export function useModal() {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("useModal must be used inside <ModalProvider>");
  }

  return context;
}

export default function ModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // A queue rather than a single slot: two calls in a row must not clobber
  // each other, and callers await their own dismissal.
  const [queue, setQueue] = useState<ModalRequest[]>([]);
  const keyRef = useRef(0);

  const current = queue[0];

  const push = useCallback(
    (
      variant: ModalVariant,
      message: string,
      options: ModalOptions | undefined,
      withCancel: boolean
    ) =>
      new Promise<boolean>((resolve) => {
        keyRef.current += 1;

        setQueue((prev) => [
          ...prev,
          {
            key: keyRef.current,
            variant,
            message,
            title: options?.title ?? DEFAULT_TITLES[variant],
            confirmLabel:
              options?.confirmLabel ?? (withCancel ? "Confirm" : "OK"),
            cancelLabel: withCancel ? options?.cancelLabel ?? "Cancel" : undefined,
            destructive: options?.destructive ?? false,
            resolve,
          },
        ]);
      }),
    []
  );

  const settle = useCallback((request: ModalRequest, value: boolean) => {
    request.resolve(value);
    setQueue((prev) => prev.filter((item) => item.key !== request.key));
  }, []);

  const value = useMemo<ModalContextValue>(
    () => ({
      alert: (message, options) =>
        push("info", message, options, false).then(() => undefined),
      info: (message, options) =>
        push("info", message, options, false).then(() => undefined),
      success: (message, options) =>
        push("success", message, options, false).then(() => undefined),
      error: (message, options) =>
        push("error", message, options, false).then(() => undefined),
      confirm: (message, options) => push("warning", message, options, true),
    }),
    [push]
  );

  return (
    <ModalContext.Provider value={value}>
      {children}
      {current && (
        <ModalDialog
          key={current.key}
          request={current}
          onSettle={(result) => settle(current, result)}
        />
      )}
    </ModalContext.Provider>
  );
}

function ModalDialog({
  request,
  onSettle,
}: {
  request: ModalRequest;
  onSettle: (value: boolean) => void;
}) {
  const titleId = useId();
  const descriptionId = useId();
  const confirmRef = useRef<HTMLButtonElement | null>(null);

  // A plain alert resolves as acknowledged; a confirm resolves as cancelled.
  const dismissValue = request.cancelLabel ? false : true;

  useEffect(() => {
    confirmRef.current?.focus();
  }, []);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.stopPropagation();
        onSettle(dismissValue);
      }
    }

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [dismissValue, onSettle]);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[var(--overlay)] px-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onSettle(dismissValue);
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="animate-dialog w-full max-w-md rounded-[14px] border border-[var(--border)] bg-[var(--background)] p-6"
      >
        <h2
          id={titleId}
          className="text-xl font-semibold tracking-[-0.02em]"
        >
          {request.title}
        </h2>

        <p id={descriptionId} className="muted mt-3">
          {request.message}
        </p>

        <div className="mt-6 flex justify-end gap-3">
          {request.cancelLabel && (
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => onSettle(false)}
              className="btn btn-sm"
            >
              {request.cancelLabel}
            </button>
          )}

          <button
            ref={confirmRef}
            type="button"
            suppressHydrationWarning
            onClick={() => onSettle(true)}
            className={`btn btn-sm ${
              request.destructive ? "btn-danger" : "btn-primary"
            }`}
          >
            {request.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
