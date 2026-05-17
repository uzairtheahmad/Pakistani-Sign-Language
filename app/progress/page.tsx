"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AuthGuard from "@/components/common/AuthGuard";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

export default function ProgressPage() {
  const router = useRouter();

  const [lessonsCompleted, setLessonsCompleted] = useState<
    Record<string, boolean>
  >({});
  const [testsCompleted, setTestsCompleted] = useState<
    Record<string, { score: number; total: number }>
  >({});

  useEffect(() => {
    async function loadProgress() {
      if (!auth.currentUser) return;

      try {
        const lessonsRef = doc(
          db,
          "users",
          auth.currentUser.uid,
          "progress",
          "lessons"
        );
        const testsRef = doc(
          db,
          "users",
          auth.currentUser.uid,
          "progress",
          "tests"
        );

        const lessonsSnap = await getDoc(lessonsRef);
        const testsSnap = await getDoc(testsRef);

        if (lessonsSnap.exists()) {
          setLessonsCompleted(lessonsSnap.data() as Record<string, boolean>);
        }

        if (testsSnap.exists()) {
          setTestsCompleted(
            testsSnap.data() as Record<string, { score: number; total: number }>
          );
        }
      } catch (error) {
        console.log(error);
      }
    }

    loadProgress();
  }, []);

  const completedLessonCount = Object.values(lessonsCompleted).filter(Boolean)
    .length;
  const completedTestCount = Object.keys(testsCompleted).length;
  const totalCompleted = completedLessonCount + completedTestCount;
  const progressPercent = Math.min((totalCompleted / 10) * 100, 100);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-canvas">
        <header className="sticky top-0 z-30 border-b border-border bg-canvas/85 backdrop-blur">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-3">
            <button
              onClick={() => router.push("/home")}
              className="text-xs font-medium text-fg-body hover:text-accent"
            >
              ← Back
            </button>
            <span className="text-sm font-semibold tracking-tight text-fg">
              Progress
            </span>
            <div className="w-12" />
          </div>
        </header>

        <main className="mx-auto w-full max-w-4xl px-6 py-10">
          <section className="pb-8">
            <h1 className="text-3xl font-bold tracking-tight text-fg">
              Your progress
            </h1>
            <p className="mt-3 text-[15px] leading-7 text-fg-body">
              {completedLessonCount} of 5 lessons completed ·{" "}
              {completedTestCount} of 5 tests completed.
            </p>

            <div className="mt-5 h-2 w-full overflow-hidden rounded-[var(--radius-pill)] bg-surface-muted">
              <div
                className="h-full rounded-[var(--radius-pill)] bg-accent transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </section>

          <section className="border-t border-border pt-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-fg-muted">
              Lessons
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {[1, 2, 3, 4, 5].map((lesson) => {
                const isCompleted = lessonsCompleted[`lesson${lesson}`];

                return (
                  <div
                    key={lesson}
                    className="rounded-[var(--radius-lg)] border border-border bg-surface p-4 text-center"
                  >
                    <p className="text-sm font-semibold tracking-tight text-fg">
                      Lesson {lesson}
                    </p>
                    <p className="mt-1 text-xs text-fg-muted">
                      {isCompleted ? "Completed" : "Locked"}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mt-10 border-t border-border pt-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-fg-muted">
              Tests
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {[1, 2, 3, 4, 5].map((test) => {
                const result = testsCompleted[`test${test}`];

                return (
                  <div
                    key={test}
                    className="rounded-[var(--radius-lg)] border border-border bg-surface p-4 text-center"
                  >
                    <p className="text-sm font-semibold tracking-tight text-fg">
                      Test {test}
                    </p>
                    <p className="mt-1 text-xs text-fg-muted">
                      {result ? `${result.score}/${result.total}` : "Not attempted"}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </AuthGuard>
  );
}
