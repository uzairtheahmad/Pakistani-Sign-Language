type CameraPanelProps = {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  cameraStarted: boolean;
  statusText: string;
  handDetected: boolean;
  confidence: number;
  prediction?: string;
  showCorrectTick?: boolean;
};

export default function CameraPanel({
  videoRef,
  cameraStarted,
  statusText,
  handDetected,
  confidence,
  prediction,
  showCorrectTick = false,
}: CameraPanelProps) {
  return (
    <section className="card">
      <p className="faint text-xs uppercase tracking-[0.14em]">Your camera</p>

      {/* object-contain shows the whole frame. object-cover cropped it to the
          panel's aspect ratio, which framed the learner very close in. */}
      <div className="relative mt-4 h-72 w-full overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface-2)]">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="h-full w-full object-contain"
        />

        {showCorrectTick && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="animate-pop">
              <div
                className="flex h-24 w-24 items-center justify-center rounded-full text-5xl text-white"
                style={{ background: "var(--accent)" }}
              >
                ✓
              </div>
            </div>
          </div>
        )}

        {!cameraStarted && (
          <div className="muted absolute inset-0 flex items-center justify-center text-sm">
            Waiting for camera access…
          </div>
        )}
      </div>

      <p className="mt-5 text-lg font-medium">{statusText}</p>

      <dl className="mt-4 grid grid-cols-3 gap-3">
        <div>
          <dt className="faint text-xs">Hand</dt>
          <dd className="text-sm">{handDetected ? "Detected" : "Not detected"}</dd>
        </div>
        <div>
          <dt className="faint text-xs">Confidence</dt>
          <dd className="text-sm">{(confidence * 100).toFixed(1)}%</dd>
        </div>
        <div>
          <dt className="faint text-xs">Prediction</dt>
          <dd className="truncate text-sm">{prediction || "None"}</dd>
        </div>
      </dl>
    </section>
  );
}
