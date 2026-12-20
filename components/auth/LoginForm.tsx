"use client";

import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { useModal } from "@/components/common/ModalProvider";

export default function LoginForm() {
  const router = useRouter();
  const modal = useModal();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleLogin() {
    setBusy(true);

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (!userCredential.user.emailVerified) {
        await modal.error("Please verify your email address first.");
        return;
      }

      router.push("/learning");
    } catch (error: any) {
      await modal.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-6 w-full">
      <div className="mb-4">
        <label className="field-label" htmlFor="login-email">
          Email
        </label>
        <input
          id="login-email"
          type="email"
          suppressHydrationWarning
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="input"
        />
      </div>

      <div className="mb-6">
        <label className="field-label" htmlFor="login-password">
          Password
        </label>
        <div className="relative">
          <input
            id="login-password"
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
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-bold"
            style={{ color: "var(--accent)" }}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <button
        type="button"
        suppressHydrationWarning
        onClick={handleLogin}
        disabled={busy}
        className="btn btn-primary btn-block"
      >
        {busy ? "Signing in…" : "Log in"}
      </button>

      <p className="muted mt-6 text-center text-sm font-semibold">
        Do not have an account?{" "}
        <Link href="/signup" className="font-bold" style={{ color: "var(--accent)" }}>
          Sign up
        </Link>
      </p>
    </div>
  );
}
