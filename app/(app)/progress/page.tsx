"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useCurrentUser } from "@/components/common/useCurrentUser";
import PageHeader from "@/components/common/PageHeader";
import { getLessonSigns, lessonIds } from "@/data/lessons";
import { getTestSigns, testIds } from "@/data/tests";

type Report = {
  kind: "lesson" | "test";
  id: number;
  score?: number;
  total?: number;
};

export default function ProgressPage() {
  const { user } = useCurrentUser();

  const [lessonsCompleted, setLessonsCompleted] = useState<
    Record<string, boolean>
  >({});
  const [testsCompleted, setTestsCompleted] = useState<
    Record<string, { score: number; total: number }>
  >({});
  const [report, setReport] = useState<Report | null>(null);

  useEffect(() => {
    async function loadProgress() {
      if (!user) return;

      try {
        const [lessonsSnap, testsSnap] = await Promise.all([
          getDoc(doc(db, "users", user.uid, "progress", "lessons")),
          getDoc(doc(db, "users", user.uid, "progress", "tests")),
        ]);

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
  }, [user]);

  const completedLessonCount = lessonIds.filter(
    (id) => lessonsCompleted[`lesson${id}`]
  ).length;
  const completedTestCount = testIds.filter(
    (id) => testsCompleted[`test${id}`]
  ).length;

  const total = lessonIds.length + testIds.length;
  const progressPercent = total
    ? Math.min(((completedLessonCount + completedTestCount) / total) * 100, 100)
    : 0;

  return (
    <>
      <PageHeader
        title="Your progress"
        description={`${completedLessonCount} of ${lessonIds.length} lessons and ${completedTestCount} of ${testIds.length} tests completed.`}
      />

      <section className="card">
        <p className="section-title">{Math.round(progressPercent)}% complete</p>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%`, background: "var(--accent)" }}
          />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="section-title">Lessons</h2>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {lessonIds.map((id) => {
            const completed = !!lessonsCompleted[`lesson${id}`];

            return completed ? (
              <button
                key={id}
                type="button"
                suppressHydrationWarning
                onClick={() => setReport({ kind: "lesson", id })}
                className="card-interactive"
              >
                <h3 className="text-base font-semibold">Lesson {id}</h3>
                <p className="muted mt-2 text-sm">Completed</p>
                <p className="faint mt-3 text-sm">View report</p>
              </button>
            ) : (
              <Link key={id} href={`/learning/${id}`} className="card-interactive block">
                <h3 className="text-base font-semibold">Lesson {id}</h3>
                <p className="muted mt-2 text-sm">Not started</p>
                <p className="mt-3 text-sm" style={{ color: "var(--accent)" }}>
                  Start now
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="section-title">Tests</h2>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {testIds.map((id) => {
            const result = testsCompleted[`test${id}`];

            return result ? (
              <button
                key={id}
                type="button"
                suppressHydrationWarning
                onClick={() =>
                  setReport({
                    kind: "test",
                    id,
                    score: result.score,
                    total: result.total,
                  })
                }
                className="card-interactive"
              >
                <h3 className="text-base font-semibold">Test {id}</h3>
                <p className="muted mt-2 text-sm">
                  {result.score} of {result.total}
                </p>
                <p className="faint mt-3 text-sm">View report</p>
              </button>
            ) : (
              <Link key={id} href={`/evaluation/${id}`} className="card-interactive block">
                <h3 className="text-base font-semibold">Test {id}</h3>
                <p className="muted mt-2 text-sm">Not attempted</p>
                <p className="mt-3 text-sm" style={{ color: "var(--accent)" }}>
                  Start now
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {report && (
        <ReportModal report={report} onClose={() => setReport(null)} />
      )}
    </>
  );
}

function ReportModal({
  report,
  onClose,
}: {
  report: Report;
  onClose: () => void;
}) {
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const isTest = report.kind === "test";

  const signs = isTest
    ? getTestSigns(report.id) ?? []
    : getLessonSigns(report.id) ?? [];

  const percent =
    isTest && report.total
      ? Math.round(((report.score ?? 0) / report.total) * 100)
      : 100;

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center overflow-y-auto bg-[var(--overlay)] px-4 py-10"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${isTest ? "Test" : "Lesson"} ${report.id} report`}
        className="animate-dialog w-full max-w-lg rounded-[14px] border border-[var(--border)] bg-[var(--background)] p-6"
      >
        <h2 className="text-xl font-semibold tracking-[-0.02em]">
          {isTest ? "Test" : "Lesson"} {report.id}
        </h2>

        <p className="muted mt-3">
          {isTest
            ? `You scored ${report.score} out of ${report.total}.`
            : "You have completed this lesson."}
        </p>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
          <div
            className="h-full rounded-full"
            style={{ width: `${percent}%`, background: "var(--accent)" }}
          />
        </div>
        <p className="faint mt-1 text-xs">{percent}%</p>

        <h3 className="mt-6 text-base font-semibold">Signs covered</h3>

        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {signs.map((sign) => (
            <div
              key={sign.id}
              className="rounded-[10px] border border-[var(--border)] p-2 text-center"
            >
              <div className="text-lg font-semibold">{sign.name}</div>
              <div className="faint truncate text-xs">{sign.modelLabel}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            suppressHydrationWarning
            onClick={onClose}
            className="btn btn-sm"
          >
            Close
          </button>

          <Link
            href={isTest ? `/evaluation/${report.id}` : `/learning/${report.id}`}
            className="btn btn-sm btn-primary"
          >
            {isTest ? "Retake test" : "Practise again"}
          </Link>
        </div>
      </div>
    </div>
  );
}
