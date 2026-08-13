"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { sendEmailVerification } from "firebase/auth";
import { auth } from "@/lib/firebase";
import SignLangBrand from "@/components/brand/SignLangBrand";
import AuthSlideshow from "@/components/auth/AuthSlideshow";
import { useModal } from "@/components/common/ModalProvider";

export default function VerifyEmailPage() {
  const router = useRouter();
  const modal = useModal();

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  async function handleVerified() {
    if (!auth.currentUser) {
      await modal.error("No signed-in account found. Please sign up again.");
      router.push("/signup");
      return;
    }

    setLoading(true);

    try {
      await auth.currentUser.reload();

      if (auth.currentUser.emailVerified) {
        await modal.success("Email verified. You can log in now.");
        router.push("/login");
      } else {
        await modal.error(
          "That email is still not verified. Open the link in your inbox first."
        );
      }
    } catch (error: any) {
      await modal.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (!auth.currentUser) {
      await modal.error("No signed-in account found. Please sign up again.");
      router.push("/signup");
      return;
    }

    setResending(true);

    try {
      await sendEmailVerification(auth.currentUser);
      await modal.success(
        "Verification email sent. Check your inbox, and your spam or junk folder if it is not there."
      );
    } catch (error: any) {
      await modal.error(error.message);
    } finally {
      setResending(false);
    }
  }

  return (
    <div className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-2">
      <div className="hidden h-screen lg:block">
        <AuthSlideshow />
      </div>

      <div className="flex items-center justify-center px-8 py-16">
        <div className="flex w-full max-w-sm flex-col items-center">
          <SignLangBrand />

          <div className="card mt-10 w-full text-center">
            <h2 className="section-title">Verify your email</h2>

            <p className="lede mt-3 text-sm">
              We have sent a verification link to your email address. Open your
              inbox and click the link to continue.
            </p>

            <p
              className="muted mt-4 rounded-[var(--radius-input)] border p-3 text-left text-xs leading-5"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface-2)",
              }}
            >
              No email in your inbox? It very often lands in the{" "}
              <strong style={{ color: "var(--text)" }}>spam or junk folder</strong>
              . Check there first, mark it as “not spam”, and only then resend.
            </p>

            <button
              type="button"
              suppressHydrationWarning
              onClick={handleVerified}
              disabled={loading}
              className="btn btn-primary btn-block mt-6"
            >
              {loading ? "Checking…" : "I have verified my email"}
            </button>

            <button
              type="button"
              suppressHydrationWarning
              onClick={handleResend}
              disabled={resending}
              className="btn btn-block mt-3"
            >
              {resending ? "Sending…" : "Resend verification email"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
