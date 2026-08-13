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
import { testIds } from "@/data/tests";

export default function EvaluationPage() {
  const router = useRouter();
  const modal = useModal();
  const { user } = useCurrentUser();

  const [testsCompleted, setTestsCompleted] = useState<
    Record<string, { score: number; total: number }>
  >({});
  const [showAddTest, setShowAddTest] = useState(false);
  const [customTests, setCustomTests] = useState<any[]>([]);

  useEffect(() => {
    async function loadTestProgress() {
      if (!user) return;

      try {
        const testsSnap = await getDoc(
          doc(db, "users", user.uid, "progress", "tests")
        );

        if (testsSnap.exists()) {
          setTestsCompleted(
            testsSnap.data() as Record<string, { score: number; total: number }>
          );
        }
      } catch (error) {
        console.log(error);
      }
    }

    loadTestProgress();
  }, [user]);

  useEffect(() => {
    async function loadCustomTests() {
      if (!user) return;

      try {
        const snap = await getDocs(
          collection(db, "users", user.uid, "customTests")
        );

        setCustomTests(
          snap.docs.map((testDoc) => ({ id: testDoc.id, ...testDoc.data() }))
        );
      } catch (error) {
        console.log(error);
      }
    }

    loadCustomTests();
  }, [user]);

  async function handleCreateTest(selectedSigns: string[]) {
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
      const newTest = {
        title: `Test ${testIds.length + customTests.length + 1}`,
        signs: selectedSignObjects,
        createdAt: new Date().toISOString(),
      };

      const docRef = await addDoc(
        collection(db, "users", user.uid, "customTests"),
        newTest
      );

      setCustomTests((prev) => [...prev, { id: docRef.id, ...newTest }]);
      setShowAddTest(false);

      await modal.success("Test created.");
    } catch (error: any) {
      await modal.error(error.message);
    }
  }

  async function handleDeleteTest(testId: string, title: string) {
    if (!user) return;

    const confirmed = await modal.confirm(
      `Delete ${title}? This cannot be undone.`,
      { title: "Delete test", confirmLabel: "Delete", destructive: true }
    );

    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, "users", user.uid, "customTests", testId));
      setCustomTests((prev) => prev.filter((test) => test.id !== testId));

      await modal.success("Test deleted.");
    } catch (error: any) {
      await modal.error(error.message);
    }
  }

  return (
    <>
      <PageHeader
        title="Evaluation"
        description="Perform each sign in front of the camera and get an automatic score. Each test unlocks the next."
        actions={
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setShowAddTest(true)}
            className="btn btn-sm"
          >
            + Add test
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {testIds.map((test, index) => {
          const previousId = testIds[index - 1];
          const previousCompleted =
            index === 0 ? true : !!testsCompleted[`test${previousId}`];

          return (
            <ProtectedCard
              key={test}
              title={`Test ${test}`}
              subtitle="PSL evaluation test"
              locked={!previousCompleted}
              completed={!!testsCompleted[`test${test}`]}
              onClick={() => router.push(`/evaluation/${test}`)}
            />
          );
        })}

        {customTests.map((test, index) => {
          const title = test.title || `Custom test ${index + 1}`;

          return (
            <div key={test.id} className="relative">
              <ProtectedCard
                title={title}
                subtitle="Your own set of signs"
                completed={!!testsCompleted[`custom_${test.id}`]}
                onClick={() => router.push(`/evaluation/custom/${test.id}`)}
              />

              <button
                type="button"
                suppressHydrationWarning
                onClick={() => handleDeleteTest(test.id, title)}
                className="btn btn-sm btn-danger-soft absolute right-3 top-3"
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>

      <SignPicker
        open={showAddTest}
        title={`Select signs (at least ${MIN_SIGNS})`}
        confirmLabel="Create test"
        onCancel={() => setShowAddTest(false)}
        onConfirm={handleCreateTest}
      />
    </>
  );
}
