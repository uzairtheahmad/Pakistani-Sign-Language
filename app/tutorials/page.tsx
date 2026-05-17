"use client";

import { useRouter } from "next/navigation";
import AuthGuard from "@/components/common/AuthGuard";

export default function TutorialsPage() {
  const router = useRouter();

  const categories = [
    { name: "English Alphabet", route: "/tutorials/english" },
    { name: "Urdu Alphabet", route: "/tutorials/urdu" },
    { name: "Fruits", route: "/tutorials/fruits" },
    { name: "Geography", route: "/tutorials/geography" },
    { name: "Birds", route: "/tutorials/birds" },
    { name: "Colors", route: "/tutorials/colors" },
  ];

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
              Video Tutorials
            </span>
            <div className="w-12" />
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl px-6 py-10">
          <section className="pb-8">
            <h1 className="text-3xl font-bold tracking-tight text-fg">
              Video tutorials
            </h1>
            <p className="mt-3 text-[15px] leading-7 text-fg-body">
              Short lessons grouped by sign category. Pick a category to begin.
            </p>
          </section>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => router.push(cat.route)}
                className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 text-left text-base font-semibold tracking-tight text-fg transition hover:-translate-y-px hover:border-accent hover:shadow-[var(--shadow-card)]"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
