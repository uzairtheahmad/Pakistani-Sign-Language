import type { Metadata } from "next";
import { FaLock } from "react-icons/fa";
import PrivacyNotice from "@/components/common/PrivacyNotice";
import { PublicFooter, PublicHeader } from "@/components/home/PublicChrome";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "What the PSL sign language app stores, and what it never uploads: no video, no images and no hand positions leave your device.",
  alternates: { canonical: "/privacy-notice" },
};

/**
 * Public copy of the privacy notice, in the same frame as the landing and
 * About pages. The in-shell /privacy page sits behind the login, which is the
 * wrong place for the link on the sign-up form to land. Both render the same
 * content component.
 */
export default function PublicPrivacyPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[var(--sky)] text-white">
      <PublicHeader />

      <section className="shell px-6 pb-20 pt-10 sm:px-8">
        <p className="sky-rise inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[15px] font-bold">
          <FaLock aria-hidden="true" className="text-[var(--sun)]" />
          Privacy
        </p>
        <h1 className="sky-rise mt-6 max-w-3xl text-5xl font-bold leading-[1.05] sm:text-6xl">
          Privacy notice
        </h1>
        <p className="sky-rise mt-6 max-w-2xl text-xl leading-relaxed [animation-delay:120ms]">
          What PSL stores, and what it deliberately does not. Your camera
          video never leaves your device.
        </p>
      </section>

      <main className="rounded-t-[56px] bg-[var(--background)] px-6 py-20 text-[var(--text)] sm:px-8">
        <div className="sky-enter mx-auto max-w-3xl [animation-delay:200ms]">
          <PrivacyNotice />
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
