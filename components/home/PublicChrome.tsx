import Link from "next/link";
import SkyMark from "@/components/brand/SkyMark";
import PublicNav from "@/components/home/PublicNav";

export const SCHOOL_URL =
  "https://www.facebook.com/p/Special-Education-Complex-Peshawar-100089578459921/";

/** Header for the public pages. Sits on the blue Sky Path hero. */
export function PublicHeader() {
  return (
    <header className="shell relative flex flex-wrap items-center justify-between gap-4 px-6 py-6 sm:px-8">
      <SkyMark href="/" variant="onSky" />

      <PublicNav />

      <div className="flex gap-3">
        <Link
          href="/login"
          className="rounded-full border-2 border-white/70 px-5 py-2.5 font-extrabold text-white transition duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/15"
        >
          Log in
        </Link>
        <Link
          href="/signup"
          className="rounded-full bg-white px-5 py-2.5 font-extrabold text-[var(--sky-deep)] shadow-[0_4px_0_#1E3F99] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_0_#1E3F99] active:translate-y-[3px] active:shadow-[0_1px_0_#1E3F99]"
        >
          Sign up
        </Link>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="bg-[var(--background)] px-6 pb-12 text-[var(--muted)] sm:px-8">
      <div className="shell flex flex-col items-center justify-between gap-3 border-t-2 border-[var(--border)] pt-7 text-sm font-semibold sm:flex-row">
        <span>
          Built and donated as a volunteer project for the Special Education
          Complex Hayatabad, Peshawar.
        </span>
        <nav aria-label="Footer" className="flex gap-5">
          <Link href="/about" className="soft-link">
            About
          </Link>
          <Link href="/privacy-notice" className="soft-link">
            Privacy notice
          </Link>
        </nav>
      </div>
    </footer>
  );
}
