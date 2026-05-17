"use client";

import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import {
  FaBookOpen,
  FaClipboardCheck,
  FaChartLine,
  FaVideo,
  FaGamepad,
  FaBrain,
} from "react-icons/fa";
import { auth } from "@/lib/firebase";
import AuthGuard from "@/components/common/AuthGuard";
import SettingsMenu from "@/components/common/SettingsMenu";
import FeatureCard from "@/components/home/FeatureCard";

export default function HomePage() {
  const router = useRouter();

  async function handleLogout() {
    await signOut(auth);
    router.push("/login");
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-canvas">
        <header className="sticky top-0 z-30 border-b border-border bg-canvas/85 backdrop-blur">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-3">
            <span className="text-sm font-semibold tracking-tight text-fg">
              SignLang
            </span>
            <div className="flex items-center gap-2">
              <SettingsMenu />
              <button
                onClick={handleLogout}
                className="rounded-[var(--radius-sm)] border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg transition hover:border-accent hover:text-accent"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl px-6 pb-20">
          <section className="pt-14 pb-10">
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-fg sm:text-5xl">
              Welcome to <span className="text-accent">SignLang</span>
            </h1>

            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-fg-body">
              An interactive web platform for learning Pakistan Sign Language.
              Practice lessons, take AI-evaluated tests, and track your progress
              at your own pace.
            </p>
          </section>

          <section className="border-t border-border pt-8">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-fg-muted">
              Features
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-2">
              <FeatureCard
                title="Learning"
                subtitle="Practice PSL lessons step by step."
                href="/learning"
                icon={FaBookOpen}
              />
              <FeatureCard
                title="Evaluation"
                subtitle="Test your PSL performance with AI feedback."
                href="/evaluation"
                icon={FaClipboardCheck}
              />
              <FeatureCard
                title="Video Tutorials"
                subtitle="Watch short lessons for different sign categories."
                href="/tutorials"
                icon={FaVideo}
              />
              <FeatureCard
                title="Runway"
                subtitle="Play an endless sign-learning game with flash cards and score tracking."
                href="/runway"
                icon={FaGamepad}
              />
              <FeatureCard
                title="Progress"
                subtitle="Track completed lessons and tests."
                href="/progress"
                icon={FaChartLine}
              />
              <FeatureCard
                title="Cognitive Analysis"
                subtitle="View dashboard insights from gameplay and learning performance."
                href="/cognitive-analysis"
                icon={FaBrain}
              />
            </div>
          </section>

          <section className="mt-14 border-t border-border pt-8">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-fg-muted">
              About
            </h2>

            <div className="mt-5 rounded-[var(--radius-lg)] border border-border bg-surface p-6">
              <p className="text-[15px] leading-7 text-fg-body">
                This project was initiated in collaboration with the{" "}
                <span className="font-semibold text-fg">
                  Special Education Complex Hayatabad
                </span>
                , an educational institute supporting students with speech
                impairments. The institute provides a structured learning
                environment tailored to help students develop communication
                skills through specialized teaching methods and assistive
                approaches.
              </p>
              <p className="mt-4 text-[15px] leading-7 text-fg-body">
                <span className="font-semibold text-fg">SignLang</span> is an
                interactive web platform designed to make Pakistan Sign Language
                accessible to everyone. Through structured lessons, AI-powered
                feedback, and real-time evaluation, learners can build fluency
                in PSL at their own pace.
              </p>
            </div>
          </section>
        </main>
      </div>
    </AuthGuard>
  );
}
