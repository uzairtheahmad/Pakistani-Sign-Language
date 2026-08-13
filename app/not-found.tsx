import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="mx-auto w-full max-w-md text-center">
        <span
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-4xl"
          role="img"
          aria-label="Waving hand"
        >
          👋
        </span>

        <h1 className="page-title mt-8">This page is not here</h1>

        <p className="muted mt-4">
          Nothing you did caused this, and nothing you have saved is affected.
          Your lessons, scores and reports are all still there. The address just
          does not match a page.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/learning" className="btn btn-primary">
            Go to lessons
          </Link>
          <Link href="/tutorials" className="btn">
            Watch a tutorial
          </Link>
        </div>

        <p className="faint mt-8 text-sm">
          If you keep ending up here, tell your teacher or the project team so it
          can be fixed.
        </p>
      </div>
    </div>
  );
}
