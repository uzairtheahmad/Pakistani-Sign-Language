"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedCard from "@/components/common/ProtectedCard";
import PageHeader from "@/components/common/PageHeader";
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
import { lessonIds } from "@/data/lessons";

export default function LearningPage() {
  const router = useRouter();
  const modal = useModal();
  const { user } = useCurrentUser();

  const [lessonsCompleted, setLessonsCompleted] = useState<
    Record<string, boolean>
  >({});
  const [showAddLesson, setShowAddLesson] = useState(false);
  const [customLessons, setCustomLessons] = useState<any[]>([]);

  useEffect(() => {
    async function loadLessonProgress() {
      if (!user) return;

      try {
        const lessonsSnap = await getDoc(
          doc(db, "users", user.uid, "progress", "lessons")
        );

        if (lessonsSnap.exists()) {
          setLessonsCompleted(lessonsSnap.data() as Record<string, boolean>);
        }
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

  return (
    <>
      <PageHeader
        title="Lessons"
        description="Work through the lessons in order. Each one unlocks the next."
        actions={
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setShowAddLesson(true)}
            className="btn btn-sm"
          >
            + Add lesson
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lessonIds.map((lesson, index) => {
          const previousId = lessonIds[index - 1];
          const previousCompleted =
            index === 0 ? true : !!lessonsCompleted[`lesson${previousId}`];

          return (
            <ProtectedCard
              key={lesson}
              title={`Lesson ${lesson}`}
              subtitle="PSL lesson"
              locked={!previousCompleted}
              completed={!!lessonsCompleted[`lesson${lesson}`]}
              onClick={() => router.push(`/learning/${lesson}`)}
            />
          );
        })}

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
