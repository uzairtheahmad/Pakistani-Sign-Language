import type { Metadata } from "next";
import AuthGuard from "@/components/common/AuthGuard";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import MobileNav from "@/components/layout/MobileNav";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[260px_1fr]">
        {/* Sticky on the grid column, not the <aside>: that is what pins it to
            the viewport and lets it scroll internally when it outgrows it. */}
        <div className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto">
          <Sidebar />
        </div>

        {/* min-w-0 or the grid child refuses to shrink and the page scrolls. */}
        <div className="flex min-w-0 flex-col">
          <TopBar />
          <MobileNav />

          <main className="min-w-0 flex-1 bg-[var(--surface)] px-6 py-10 lg:px-10">
            {/* h-full + flex-col is what lets a page pin a footer with mt-auto. */}
            <div className="mx-auto flex h-full w-full max-w-6xl flex-col">
              {children}
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
