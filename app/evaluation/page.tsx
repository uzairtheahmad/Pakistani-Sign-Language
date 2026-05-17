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

export default function EvaluationPage() {
  const router = useRouter();

  const [testsCompleted, setTestsCompleted] = useState<
    Record<string, { score: number; total: number }>
  >({});

  const [showAddTest, setShowAddTest] = useState(false);
  const [selectedSigns, setSelectedSigns] = useState<string[]>([]);
  const [customTests, setCustomTests] = useState<any[]>([]);

  useEffect(() => {
    async function loadTestProgress() {
      if (!auth.currentUser) return;

      try {
        const testsRef = doc(
          db,
          "users",
          auth.currentUser.uid,
          "progress",
          "tests"
        );

        const testsSnap = await getDoc(testsRef);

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
  }, []);

  useEffect(() => {
    async function loadCustomTests() {
      if (!auth.currentUser) return;

      try {
        const testsRef = collection(
          db,
          "users",
          auth.currentUser.uid,
          "customTests"
        );

        const snap = await getDocs(testsRef);

        const loadedTests = snap.docs.map((testDoc) => ({
          id: testDoc.id,
          ...testDoc.data(),
        }));

        setCustomTests(loadedTests);
      } catch (error) {
        console.log(error);
      }
    }

    loadCustomTests();
  }, []);

  async function handleCreateTest() {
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
      const testsRef = collection(
        db,
        "users",
        auth.currentUser.uid,
        "customTests"
      );

      const newTest = {
        title: `Test ${customTests.length + 3}`,
        signs: selectedSignObjects,
        createdAt: new Date().toISOString(),
      };

      const docRef = await addDoc(testsRef, newTest);

      setCustomTests((prev) => [...prev, { id: docRef.id, ...newTest }]);

      setSelectedSigns([]);
      setShowAddTest(false);

      alert("Test created successfully.");
    } catch (error: any) {
      alert(error.message);
    }
  }

  async function handleDeleteTest(testId: string) {
    if (!auth.currentUser) return;

    const confirmDelete = confirm("Delete this custom test?");
    if (!confirmDelete) return;

    try {
      await deleteDoc(
        doc(db, "users", auth.currentUser.uid, "customTests", testId)
      );

      setCustomTests((prev) => prev.filter((test) => test.id !== testId));

      alert("Test deleted.");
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
              Evaluation
            </span>
            <button
              onClick={() => setShowAddTest(true)}
              className="rounded-[var(--radius-sm)] border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg transition hover:border-accent hover:text-accent"
            >
              + Add Test
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl px-6 py-10">
          <section className="pb-8">
            <h1 className="text-3xl font-bold tracking-tight text-fg">
              Evaluations
            </h1>
            <p className="mt-3 text-[15px] leading-7 text-fg-body">
              Test your PSL recognition with AI-evaluated tests. Each test
              unlocks the next.
            </p>
          </section>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2].map((test) => {
              const previousTestCompleted =
                test === 1 ? true : !!testsCompleted[`test${test - 1}`];
              const isCompleted = !!testsCompleted[`test${test}`];

              return (
                <ProtectedCard
                  key={test}
                  title={`Test ${test}`}
                  subtitle="PSL evaluation test"
                  locked={!previousTestCompleted}
                  completed={isCompleted}
                  onClick={() => router.push(`/evaluation/${test}`)}
                />
              );
            })}

            {customTests.map((test, index) => (
              <div key={test.id} className="relative">
                <ProtectedCard
                  title={test.title || `Test ${index + 3}`}
                  subtitle="PSL evaluation test"
                  locked={false}
                  completed={!!testsCompleted[`custom_${test.id}`]}
                  onClick={() => router.push(`/evaluation/custom/${test.id}`)}
                />

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteTest(test.id);
                  }}
                  className="absolute right-3 top-3 rounded-[var(--radius-sm)] border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg-body transition hover:border-[#b91c1c] hover:text-[#b91c1c]"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </main>

        {showAddTest && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
            <div className="w-full max-w-3xl rounded-[var(--radius-lg)] border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
              <h3 className="text-base font-semibold tracking-tight text-fg">
                Select 5 signs
              </h3>

              <p className="mt-1 text-xs text-fg-muted">
                Selected: {selectedSigns.length}/5
              </p>

              <div className="mt-4 max-h-[60vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {availableSigns.map((sign) => {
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
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowAddTest(false);
                    setSelectedSigns([]);
                  }}
                  className="rounded-[var(--radius)] border border-border bg-surface px-4 py-2 text-sm font-medium text-fg transition hover:border-accent hover:text-accent"
                >
                  Cancel
                </button>

                <button
                  onClick={handleCreateTest}
                  disabled={selectedSigns.length !== 5}
                  className="rounded-[var(--radius)] bg-accent px-4 py-2 text-sm font-semibold text-fg-on-accent transition hover:opacity-90 disabled:opacity-50"
                >
                  Create test
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AuthGuard>
  );
}
