"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AuthGuard from "@/components/common/AuthGuard";
import ProtectedCard from "@/components/common/ProtectedCard";
import { auth, db } from "@/lib/firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
} from "firebase/firestore";
import { availableSigns } from "@/data/availableSigns";

export default function LearningPage() {
  const router = useRouter();

  const [lessonsCompleted, setLessonsCompleted] = useState<
    Record<string, boolean>
  >({});
  const [showAddLesson, setShowAddLesson] = useState(false);
  const [selectedSigns, setSelectedSigns] = useState<string[]>([]);
  const [customLessons, setCustomLessons] = useState<any[]>([]);

  useEffect(() => {
    async function loadLessonProgress() {
      if (!auth.currentUser) return;

      try {
        const lessonsRef = doc(
          db,
          "users",
          auth.currentUser.uid,
          "progress",
          "lessons"
        );
        const lessonsSnap = await getDoc(lessonsRef);

        if (lessonsSnap.exists()) {
          setLessonsCompleted(lessonsSnap.data() as Record<string, boolean>);
        }
      } catch (error) {
        console.log(error);
      }
    }

    loadLessonProgress();
  }, []);

  useEffect(() => {
    async function loadCustomLessons() {
      if (!auth.currentUser) return;

      try {
        const lessonsRef = collection(
          db,
          "users",
          auth.currentUser.uid,
          "customLessons"
        );

        const snap = await getDocs(lessonsRef);

        const loadedLessons = snap.docs.map((lessonDoc) => ({
          id: lessonDoc.id,
          ...lessonDoc.data(),
        }));

        setCustomLessons(loadedLessons);
      } catch (error) {
        console.log(error);
      }
    }

    loadCustomLessons();
  }, []);

  const unusedSigns = availableSigns;

  async function handleCreateLesson() {
    if (!auth.currentUser) {
      alert("User not logged in");
      return;
    }

    if (selectedSigns.length !== 5) {
      alert("Please select exactly 5 signs.");
      return;
    }

    const selectedSignObjects = availableSigns.filter((sign) =>
      selectedSigns.includes(sign.id)
    );

    try {
      const lessonsRef = collection(
        db,
        "users",
        auth.currentUser.uid,
        "customLessons"
      );

      const newLesson = {
        title: `Lesson ${customLessons.length + 3}`,
        signs: selectedSignObjects,
        createdAt: new Date().toISOString(),
      };

      const docRef = await addDoc(lessonsRef, newLesson);

      setCustomLessons((prev) => [
        ...prev,
        { id: docRef.id, ...newLesson },
      ]);

      setSelectedSigns([]);
      setShowAddLesson(false);

      alert("Lesson created successfully.");
    } catch (error: any) {
      alert(error.message);
    }
  }

  async function handleDeleteLesson(lessonId: string) {
    if (!auth.currentUser) return;

    const confirmDelete = confirm("Delete this custom lesson?");
    if (!confirmDelete) return;

    try {
      await deleteDoc(
        doc(db, "users", auth.currentUser.uid, "customLessons", lessonId)
      );

      setCustomLessons((prev) =>
        prev.filter((lesson) => lesson.id !== lessonId)
      );

      alert("Lesson deleted.");
    } catch (error: any) {
      alert(error.message);
    }
  }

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
              Learning
            </span>
            <button
              onClick={() => setShowAddLesson(true)}
              className="rounded-[var(--radius-sm)] border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg transition hover:border-accent hover:text-accent"
            >
              + Add Lesson
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl px-6 py-10">
          <section className="pb-8">
            <h1 className="text-3xl font-bold tracking-tight text-fg">
              Lessons
            </h1>
            <p className="mt-3 text-[15px] leading-7 text-fg-body">
              Complete lessons in order. Each lesson unlocks the next.
            </p>
          </section>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2].map((lesson) => {
              const previousLessonCompleted =
                lesson === 1 ? true : lessonsCompleted[`lesson${lesson - 1}`];
              const isCompleted = !!lessonsCompleted[`lesson${lesson}`];

              return (
                <ProtectedCard
                  key={lesson}
                  title={`Lesson ${lesson}`}
                  subtitle="PSL lesson"
                  locked={!previousLessonCompleted}
                  completed={isCompleted}
                  onClick={() => router.push(`/learning/${lesson}`)}
                />
              );
            })}

            {customLessons.map((lesson, index) => (
              <div key={lesson.id} className="relative">
                <ProtectedCard
                  title={lesson.title || `Lesson ${index + 3}`}
                  subtitle="PSL lesson"
                  locked={false}
                  completed={false}
                  onClick={() => router.push(`/learning/custom/${lesson.id}`)}
                />

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteLesson(lesson.id);
                  }}
                  className="absolute right-3 top-3 rounded-[var(--radius-sm)] border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg-body transition hover:border-[#b91c1c] hover:text-[#b91c1c]"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </main>

        {showAddLesson && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
            <div className="w-full max-w-3xl rounded-[var(--radius-lg)] border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
              <h3 className="text-base font-semibold tracking-tight text-fg">
                Select 5 signs
              </h3>

              <p className="mt-1 text-xs text-fg-muted">
                Selected: {selectedSigns.length}/5
              </p>

              <div className="mt-4 max-h-[60vh] overflow-y-auto">
                {unusedSigns.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {unusedSigns.map((sign) => {
                      const selected = selectedSigns.includes(sign.id);

                      return (
                        <div
                          key={sign.id}
                          onClick={() => {
                            if (selected) {
                              setSelectedSigns((prev) =>
                                prev.filter((id) => id !== sign.id)
                              );
                            } else if (selectedSigns.length < 5) {
                              setSelectedSigns((prev) => [...prev, sign.id]);
                            }
                          }}
                          className={`cursor-pointer rounded-[var(--radius)] border p-3 text-center transition ${
                            selected
                              ? "border-accent bg-accent-soft"
                              : "border-border hover:border-accent"
                          }`}
                        >
                          <img
                            src={sign.imagePath}
                            alt={sign.modelLabel}
                            className="mx-auto h-16 w-16 rounded-[var(--radius-sm)] object-cover"
                          />
                          <div className="mt-2 text-base font-semibold tracking-tight text-fg">
                            {sign.name}
                          </div>
                          <div className="text-xs text-fg-muted">
                            {sign.modelLabel}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-[var(--radius)] border border-border bg-accent-soft p-4 text-center text-sm font-medium text-accent">
                    No unused signs available.
                  </div>
                )}
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowAddLesson(false);
                    setSelectedSigns([]);
                  }}
                  className="rounded-[var(--radius)] border border-border bg-surface px-4 py-2 text-sm font-medium text-fg transition hover:border-accent hover:text-accent"
                >
                  Cancel
                </button>

                <button
                  onClick={handleCreateLesson}
                  disabled={selectedSigns.length !== 5}
                  className="rounded-[var(--radius)] bg-accent px-4 py-2 text-sm font-semibold text-fg-on-accent transition hover:opacity-90 disabled:opacity-50"
                >
                  Create lesson
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AuthGuard>
  );
}
