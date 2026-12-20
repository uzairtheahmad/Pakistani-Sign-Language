"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaCamera, FaPlus, FaTrophy } from "react-icons/fa";
import ProtectedCard from "@/components/common/ProtectedCard";
import LessonPath, {
  type PathStep,
  type StepStatus,
} from "@/components/dashboard/LessonPath";
import { PracticeCards, ProgressRing } from "@/components/dashboard/DashboardSide";
import SignPicker, { MIN_SIGNS } from "@/components/common/SignPicker";
import { useCurrentUser } from "@/components/common/useCurrentUser";
import { useModal } from "@/components/common/ModalProvider";
import { db } from "@/lib/firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
} from "firebase/firestore";
import { availableSigns } from "@/data/availableSigns";
import { getLessonSigns, lessonIds } from "@/data/lessons";
import { getTestSigns, testIds } from "@/data/tests";

type TestResult = { score: number; total: number };

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

/**
 * Lessons and tests interleaved (Lesson 1, Test 1, Lesson 2, …). Each chain
 * keeps its own unlock rule, the same one the Learning and Evaluation lists
 * use: an item opens once the previous item of its kind is complete.
 */
function buildSteps(
  lessonsCompleted: Record<string, boolean>,
  testsCompleted: Record<string, TestResult>
): PathStep[] {
  const steps: Omit<PathStep, "status">[] = [];
  const raw: { done: boolean; unlocked: boolean }[] = [];
  const count = Math.max(lessonIds.length, testIds.length);

  for (let index = 0; index < count; index++) {
    const lessonId = lessonIds[index];
    if (lessonId !== undefined) {
      steps.push({
        key: `lesson${lessonId}`,
        kind: "lesson",
        title: `Lesson ${lessonId}`,
        href: `/learning/${lessonId}`,
      });
      raw.push({
        done: !!lessonsCompleted[`lesson${lessonId}`],
        unlocked:
          index === 0 || !!lessonsCompleted[`lesson${lessonIds[index - 1]}`],
      });
    }

    const testId = testIds[index];
    if (testId !== undefined) {
      steps.push({
        key: `test${testId}`,
        kind: "test",
        title: `Test ${testId}`,
        href: `/evaluation/${testId}`,
      });
      raw.push({
        done: !!testsCompleted[`test${testId}`],
        unlocked: index === 0 || !!testsCompleted[`test${testIds[index - 1]}`],
      });
    }
  }

  let currentFound = false;

  return steps.map((step, index) => {
    const { done, unlocked } = raw[index];
    let status: StepStatus = done ? "done" : unlocked ? "open" : "locked";

    if (status === "open" && !currentFound) {
      status = "current";
      currentFound = true;
    }

    return { ...step, status };
  });
}

export default function LearningPage() {
  const router = useRouter();
  const modal = useModal();
  const { user } = useCurrentUser();

  const [lessonsCompleted, setLessonsCompleted] = useState<
    Record<string, boolean>
  >({});
  const [testsCompleted, setTestsCompleted] = useState<
    Record<string, TestResult>
  >({});
  const [name, setName] = useState("");
  const [showAddLesson, setShowAddLesson] = useState(false);
  const [customLessons, setCustomLessons] = useState<any[]>([]);

  useEffect(() => {
    async function loadLessonProgress() {
      if (!user) return;

      try {
        const [lessonsSnap, testsSnap, profileSnap] = await Promise.all([
          getDoc(doc(db, "users", user.uid, "progress", "lessons")),
          getDoc(doc(db, "users", user.uid, "progress", "tests")),
          getDoc(doc(db, "users", user.uid, "profile", "info")),
        ]);

        if (lessonsSnap.exists()) {
          setLessonsCompleted(lessonsSnap.data() as Record<string, boolean>);
        }

        if (testsSnap.exists()) {
          setTestsCompleted(testsSnap.data() as Record<string, TestResult>);
        }

        setName((profileSnap.data()?.name as string | undefined) ?? "");
      } catch (error) {
        console.log(error);
      }
    }

    loadLessonProgress();
  }, [user]);

  useEffect(() => {
    async function loadCustomLessons() {
      if (!user) return;

      try {
        const snap = await getDocs(
          collection(db, "users", user.uid, "customLessons")
        );

        setCustomLessons(
          snap.docs.map((lessonDoc) => ({
            id: lessonDoc.id,
            ...lessonDoc.data(),
          }))
        );
      } catch (error) {
        console.log(error);
      }
    }

    loadCustomLessons();
  }, [user]);

  async function handleCreateLesson(selectedSigns: string[]) {
    if (!user) {
      await modal.error("You are not signed in.");
      return;
    }

    if (selectedSigns.length < MIN_SIGNS) {
      await modal.error(`Please select at least ${MIN_SIGNS} signs.`);
      return;
    }

    const selectedSignObjects = availableSigns.filter((sign) =>
      selectedSigns.includes(sign.id)
    );

    try {
      const newLesson = {
        title: `Lesson ${lessonIds.length + customLessons.length + 1}`,
        signs: selectedSignObjects,
        createdAt: new Date().toISOString(),
      };

      const docRef = await addDoc(
        collection(db, "users", user.uid, "customLessons"),
        newLesson
      );

      setCustomLessons((prev) => [...prev, { id: docRef.id, ...newLesson }]);
      setShowAddLesson(false);

      await modal.success("Lesson created.");
    } catch (error: any) {
      await modal.error(error.message);
    }
  }

  async function handleDeleteLesson(lessonId: string, title: string) {
    if (!user) return;

    const confirmed = await modal.confirm(
      `Delete ${title}? This cannot be undone.`,
      { title: "Delete lesson", confirmLabel: "Delete", destructive: true }
    );

    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, "users", user.uid, "customLessons", lessonId));

      setCustomLessons((prev) =>
        prev.filter((lesson) => lesson.id !== lessonId)
      );

      await modal.success("Lesson deleted.");
    } catch (error: any) {
      await modal.error(error.message);
    }
  }

  const steps = buildSteps(lessonsCompleted, testsCompleted);
  const current = steps.find((step) => step.status === "current");
  const doneCount = steps.filter((step) => step.status === "done").length;
  const lessonsDone = lessonIds.filter((id) => lessonsCompleted[`lesson${id}`]).length;
  const testsDone = testIds.filter((id) => testsCompleted[`test${id}`]).length;

  const currentId = current ? Number(current.key.replace(/\D/g, "")) : null;
  const currentSigns =
    current && currentId !== null
      ? current.kind === "lesson"
        ? getLessonSigns(currentId) ?? []
        : getTestSigns(currentId) ?? []
      : [];
  // Tests have no photos of their own; their letters match the lesson's.
  const previewImage =
    current && currentId !== null
      ? getLessonSigns(currentId)?.[0]?.imagePath
      : undefined;

  const firstName = name.trim().split(/\s+/)[0];

  return (
    <>
      <header className="sky-enter mb-8">
        <p className="eyebrow">Your learning path</p>
        <h1 className="page-title mt-1">
          {greeting()}
          {firstName ? `, ${firstName}` : ""}
        </h1>
      </header>

      <div className="flex flex-wrap gap-6">
        <section
          aria-labelledby="path-title"
          className="sky-enter relative min-w-0 flex-[2_1_520px] overflow-hidden rounded-[36px] [animation-delay:80ms] border-2 border-[var(--meadow-border)] bg-[var(--meadow)]"
        >
          <span aria-hidden="true" className="absolute left-[6%] top-28 h-16 w-16 rounded-[999px_999px_999px_30px] bg-[var(--meadow-bush)]" />
          <span aria-hidden="true" className="absolute right-[7%] top-64 h-20 w-20 rounded-[999px_999px_30px_999px] bg-[var(--meadow-bush)]" />
          <span aria-hidden="true" className="absolute bottom-40 left-[10%] h-12 w-12 rounded-full bg-[var(--meadow-bush)]" />

          <div className="relative m-5 flex items-center justify-between gap-3 rounded-[22px] bg-[var(--background)] px-5 py-3.5 shadow-[0_4px_0_var(--meadow-border)]">
            <div>
              <p className="eyebrow">Unit 1 · Urdu alphabet</p>
              <h2 id="path-title" className="text-[1.4rem]">
                {doneCount} of {steps.length} steps done
              </h2>
            </div>
            <Link href="/progress" className="btn btn-sm">
              Progress
            </Link>
          </div>

          <div className="relative px-4 pb-4 pt-12">
            <LessonPath steps={steps} />
          </div>

          <div className="relative m-5 mt-2 flex flex-wrap items-center justify-between gap-4 rounded-[26px] bg-[var(--background)] px-6 py-5 shadow-[0_6px_0_var(--meadow-border)]">
            {current ? (
              <>
                <div className="flex min-w-0 items-center gap-4">
                  {previewImage ? (
                    <img
                      src={previewImage}
                      alt=""
                      className="h-16 w-16 shrink-0 rounded-[18px] object-cover"
                    />
                  ) : (
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[18px] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <FaCamera aria-hidden="true" size={24} />
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="eyebrow" style={{ color: "var(--accent)" }}>
                      Up next · {current.kind === "lesson" ? "Lesson" : "Camera test"}
                    </p>
                    <p className="font-[family-name:var(--font-heading)] text-2xl font-semibold">
                      {current.title}
                    </p>
                    {currentSigns.length > 0 && (
                      <p className="muted text-sm font-bold" dir="auto">
                        {currentSigns.map((sign) => sign.name).join("  ")}
                      </p>
                    )}
                  </div>
                </div>
                <Link href={current.href} className="btn btn-primary btn-lg">
                  Start
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[18px] bg-[var(--sun)] text-[var(--ink)] shadow-[0_4px_0_var(--sun-deep)]">
                  <FaTrophy aria-hidden="true" size={26} />
                </span>
                <div>
                  <p className="font-[family-name:var(--font-heading)] text-2xl font-semibold">
                    Every lesson and test done!
                  </p>
                  <p className="muted font-bold">
                    Keep practising with the games, or build your own lesson below.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-5">
          <section className="card lift sky-enter flex items-center gap-5 [animation-delay:160ms]">
            <ProgressRing done={doneCount} total={steps.length} />
            <div>
              <h2 className="text-xl">Your progress</h2>
              <p className="muted mt-1 font-bold">
                {lessonsDone} of {lessonIds.length} lessons
              </p>
              <p className="muted font-bold">
                {testsDone} of {testIds.length} tests
              </p>
            </div>
          </section>

          <section aria-labelledby="practice-title" className="sky-enter [animation-delay:240ms]">
            <h2 id="practice-title" className="mb-3 text-2xl">
              Practice your skills
            </h2>
            <PracticeCards />
          </section>
        </div>
      </div>

      <section aria-labelledby="custom-title" className="reveal mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="custom-title" className="text-2xl">
              Your own lessons
            </h2>
            <p className="muted mt-1 font-semibold">
              Pick any signs and practise them as a lesson.
            </p>
          </div>
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setShowAddLesson(true)}
            className="btn btn-primary"
          >
            <FaPlus aria-hidden="true" size={13} />
            Add lesson
          </button>
        </div>

        {customLessons.length === 0 ? (
          <p className="card-muted muted mt-5 text-center font-semibold">
            No custom lessons yet.
          </p>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {customLessons.map((lesson, index) => {
              const title = lesson.title || `Custom lesson ${index + 1}`;

              return (
                <div key={lesson.id} className="relative">
                  <ProtectedCard
                    title={title}
                    subtitle="Your own set of signs"
                    completed={!!lessonsCompleted[`custom_${lesson.id}`]}
                    onClick={() => router.push(`/learning/custom/${lesson.id}`)}
                  />

                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => handleDeleteLesson(lesson.id, title)}
                    className="btn btn-sm btn-danger-soft absolute right-3 top-3"
                  >
                    Delete
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <SignPicker
        open={showAddLesson}
        title={`Select signs (at least ${MIN_SIGNS})`}
        confirmLabel="Create lesson"
        onCancel={() => setShowAddLesson(false)}
        onConfirm={handleCreateLesson}
      />
    </>
  );
}
