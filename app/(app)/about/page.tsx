import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import TeamCard from "@/components/home/TeamCard";
import { teamMembers } from "@/data/team";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Pakistan Sign Lang"
        description="An interactive platform for learning Pakistan Sign Language, built for and with the Special Education Complex Hayatabad."
      />

      <section className="card">
        <h2 className="section-title">Why it exists</h2>

        <p className="lede mt-3">
          Pakistan Sign Lang was built for the special students of the{" "}
          <strong className="font-semibold text-[var(--text)]">
            Special Education Complex Hayatabad
          </strong>
          , an institute supporting students with speech and hearing
          impairments. It was not designed as a general-purpose product and then
          handed over. It was shaped around how those students already learn at
          the institute: one sign at a time, with plenty of repetition, and with
          a teacher nearby.
        </p>

        <p className="lede mt-4">
          That is also why the interface is so plain. Every colour and animation
          that is not doing a job has been taken out, so the sign on the screen
          is the most interesting thing on it.
        </p>

        <p className="lede mt-4">
          The project was built and donated as a volunteer project for the
          institute.
        </p>
      </section>

      <section className="card mt-6">
        <h2 className="section-title">How it works</h2>

        <p className="lede mt-3">
          The camera feed is read by MediaPipe, which finds the position of the
          hand, and those positions are classified by a small model running in
          the browser. Both run entirely on the device. The video is never
          uploaded and never leaves the computer. Only the resulting scores are
          saved to the account.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="section-title">The team</h2>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {teamMembers.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      </section>

      {/* mt-auto pins the footer to the viewport bottom when the page is short:
          the shell container is flex h-full flex-col. The padding sits on the
          wrapper, not the rule, because .divider has a background and would
          otherwise paint as a 64px block. */}
      <div className="mt-auto pt-16">
        <div className="divider" />
      </div>

      <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="faint">
          Built and donated as a volunteer project for the Special Education
          Complex Hayatabad.
        </span>
        <Link href="/privacy" className="faint hover:underline">
          Privacy notice
        </Link>
      </footer>
    </>
  );
}
