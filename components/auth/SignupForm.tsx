"use client";

import { auth } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { useModal } from "@/components/common/ModalProvider";

export default function SignupForm() {
  const router = useRouter();
  const modal = useModal();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSignup() {
    if (password !== confirmPassword) {
      await modal.error("The passwords do not match.");
      return;
    }

    setBusy(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (userCredential.user) {
        await sendEmailVerification(userCredential.user);
      }

      router.push("/verify-email");
    } catch (error: any) {
      await modal.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-10 w-full">
      <div className="mb-4">
        <label className="field-label" htmlFor="signup-name">
          Full name
        </label>
        <input
          id="signup-name"
          type="text"
          suppressHydrationWarning
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="input"
        />
      </div>

      <div className="mb-4">
        <label className="field-label" htmlFor="signup-email">
          Email
        </label>
        <input
          id="signup-email"
          type="email"
          suppressHydrationWarning
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="input"
        />
      </div>

      <div className="mb-4">
        <label className="field-label" htmlFor="signup-password">
          Password
        </label>
        <div className="relative">
          <input
            id="signup-password"
            type={showPassword ? "text" : "password"}
            suppressHydrationWarning
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="input pr-16"
          />
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium"
            style={{ color: "var(--accent)" }}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <div className="mb-6">
        <label className="field-label" htmlFor="signup-confirm">
          Confirm password
        </label>
        <div className="relative">
          <input
            id="signup-confirm"
            type={showConfirm ? "text" : "password"}
            suppressHydrationWarning
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            className="input pr-16"
          />
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setShowConfirm((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium"
            style={{ color: "var(--accent)" }}
          >
            {showConfirm ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <button
        type="button"
        suppressHydrationWarning
        onClick={handleSignup}
        disabled={busy}
        className="btn btn-primary btn-block"
      >
        {busy ? "Creating account…" : "Sign up"}
      </button>

      <p
        className="muted mt-4 rounded-[var(--radius-input)] border p-3 text-xs leading-5"
        style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}
      >
        After signing up we send you a verification email. It often lands in the{" "}
        <strong style={{ color: "var(--text)" }}>spam or junk folder</strong>, so
        if you do not see it in your inbox within a few minutes, check there and
        mark it as “not spam”.
      </p>

      <p className="faint mt-4 text-center text-xs leading-5">
        By creating an account you agree to how your data is handled, described
        in the{" "}
        <Link href="/privacy-notice" className="underline">
          privacy notice
        </Link>
        .
      </p>

      <p className="muted mt-4 text-center text-sm">
        Already have an account?{" "}
        <Link href="/login" className="font-medium" style={{ color: "var(--accent)" }}>
          Log in
        </Link>
      </p>
    </div>
  );
}
