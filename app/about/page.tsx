import type { Metadata } from "next";
import Link from "next/link";
import { FaCamera, FaHandsHelping, FaLock } from "react-icons/fa";
import TeamCard from "@/components/home/TeamCard";
import {
  PublicFooter,
  PublicHeader,
  SCHOOL_URL,
} from "@/components/home/PublicChrome";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "About – a free Pakistan Sign Language app for deaf students",
  description: "PSL is a free sign language learning app built with the Special Education Complex Hayatabad, Peshawar, for deaf and hard-of-hearing students. Meet the team and see how sign language recognition works in the browser.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[var(--sky)] text-white">
      <PublicHeader />

      <section className="shell px-6 pb-20 pt-10 sm:px-8">
        <p className="sky-rise inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-[15px] font-bold">
          About PSL
        </p>
        <h1 className="sky-rise mt-6 max-w-3xl text-5xl font-bold leading-[1.05] sm:text-6xl">
          Made with one school, for every learner of Pakistan Sign Language
        </h1>
        <p className="sky-rise mt-6 max-w-2xl text-xl leading-relaxed [animation-delay:120ms]">
          An interactive platform for learning Pakistan Sign Language (PSL),
          built for and with the{" "}
          <a
            href={SCHOOL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline"
          >
            Special Education Complex Hayatabad
          </a>{" "}
          in Peshawar.
        </p>
      </section>

      <main className="rounded-t-[56px] bg-[var(--background)] px-6 py-20 text-[var(--text)] sm:px-8">
        <div className="shell">
          <section className="flex flex-wrap items-center gap-12">
            <div className="reveal relative min-w-0 flex-[1_1_420px]">
              <img
                src="/images/school/classroom.jpg"
                alt="Students raising their hands in a classroom at the Special Education Complex Hayatabad"
                className="relative aspect-[4/3] w-full rounded-[32px] object-cover shadow-[0_8px_0_var(--border-strong)]"
              />
            </div>
            <div className="reveal min-w-0 flex-[1_1_420px]">
              <h2 className="text-[2.4rem] font-bold">Why it exists</h2>
              <p className="lede mt-4 max-w-none text-lg">
                PSL was built for the special students of the{" "}
                <strong className="font-bold text-[var(--text)]">
                  Special Education Complex Hayatabad
                </strong>
                , an institute supporting students with speech and hearing
                impairments. It was not designed as a general-purpose product
                and then handed over. It was shaped around how those students
                already learn at the institute: one sign at a time, with plenty
                of repetition, and with a teacher nearby.
              </p>
              <p className="lede mt-4 max-w-none text-lg">
                That is why lessons are short, every screen puts the sign
                first, and practice feels like a game.
              </p>
            </div>
          </section>

          <section className="mt-24 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="reveal lift rounded-[32px] bg-[var(--surface)] p-7">
              <span className="nudge flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)] text-white shadow-[0_4px_0_var(--accent-deep)]">
                <FaCamera aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-2xl">How it works</h2>
              <p className="muted mt-2 leading-relaxed">
                The camera feed is read by MediaPipe, which finds the position
                of the hand, and those positions are classified by a small
                model running in the browser.
              </p>
            </div>
            <div style={{ ["--i" as string]: 1 }} className="reveal lift rounded-[32px] bg-[var(--success-soft)] p-7">
              <span className="nudge flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--success)] text-white shadow-[0_4px_0_var(--success-deep)]">
                <FaLock aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-2xl">Private by design</h2>
              <p className="muted mt-2 leading-relaxed">
                Both run entirely on the device. The video is never uploaded and
                never leaves the computer. Only the resulting scores are saved
                to the account.{" "}
                <Link
                  href="/privacy-notice"
                  className="font-bold underline"
                  style={{ color: "var(--accent)" }}
                >
                  Privacy notice
                </Link>
              </p>
            </div>
            <div
              className="reveal lift rounded-[32px] p-7"
              style={{
                background: "color-mix(in srgb, var(--sun) 22%, var(--background))",
                ["--i" as string]: 2,
              }}
            >
              <span className="nudge flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--sun)] text-[var(--ink)] shadow-[0_4px_0_var(--sun-deep)]">
                <FaHandsHelping aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-2xl">A volunteer project</h2>
              <p className="muted mt-2 leading-relaxed">
                The project was built and donated as a volunteer project for the
                institute, and is free for every student and teacher.
              </p>
            </div>
          </section>

          <section className="mt-24">
            <h2 className="reveal text-center text-[2.4rem] font-bold">The team</h2>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {teamMembers.map((member, index) => (
                <div
                  key={member.name}
                  className="reveal"
                  style={{ ["--i" as string]: index % 4 }}
                >
                  <TeamCard member={member} />
                </div>
              ))}
            </div>
          </section>

          <section className="reveal mt-24 flex flex-wrap items-center gap-10 rounded-[40px] bg-[var(--surface)] p-8 sm:p-10">
            <img
              src="/images/school/building.jpg"
              alt="Front of the Special Education Complex building in Hayatabad, Peshawar"
              className="aspect-[4/3] w-full max-w-[420px] flex-[1_1_300px] rounded-[28px] object-cover"
            />
            <div className="min-w-0 flex-[1_1_320px]">
              <h2 className="text-[2rem] font-bold">Start learning with us</h2>
              <p className="muted mt-3 text-lg">
                Create a free account and sign your first letter in a minute.
              </p>
              <Link href="/signup" className="btn btn-sun btn-lg mt-6">
                Create a free account
              </Link>
            </div>
          </section>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
