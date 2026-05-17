"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import SignLangBrand from "@/components/brand/SignLangBrand";
import AuthSlideshow from "@/components/auth/AuthSlideshow";

export default function VerifyEmailPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleVerified() {
    if (!auth.currentUser) {
      alert("No user found. Please sign up again.");
      router.push("/signup");
      return;
    }

    setLoading(true);

    try {
      await auth.currentUser.reload();

      if (auth.currentUser.emailVerified) {
        alert("Email verified successfully.");
        router.push("/login");
      } else {
        alert(
          "Your email is still not verified. Please click the link in your inbox first."
        );
      }
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:block h-screen">
        <AuthSlideshow />
      </div>

      <div className="flex items-center justify-center bg-canvas px-8 py-12">
        <div className="w-full max-w-sm flex flex-col items-center">
          <SignLangBrand />

          <div className="mt-8 w-full rounded-[var(--radius-lg)] border border-border bg-surface p-6 text-center shadow-[var(--shadow-card)]">
            <h2 className="text-lg font-semibold text-fg">
              Verify your email
            </h2>

            <p className="mt-3 text-sm leading-6 text-fg-body">
              We&apos;ve sent a verification link to your email address. Open
              your inbox and click the link to continue.
            </p>

            <button
              onClick={handleVerified}
              disabled={loading}
              className="mt-6 w-full rounded-[var(--radius)] bg-accent py-2.5 text-sm font-semibold text-fg-on-accent transition hover:opacity-90 disabled:opacity-60"
            >
              {loading ? "Checking…" : "I have verified my email"}
            </button>

            <button className="mt-3 w-full rounded-[var(--radius)] border border-border bg-surface py-2.5 text-sm font-medium text-fg transition hover:border-accent hover:text-accent">
              Resend verification email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
