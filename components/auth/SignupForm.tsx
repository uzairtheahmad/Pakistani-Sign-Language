"use client";

import { auth } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import { useRouter } from "next/navigation";

import Link from "next/link";
import { useState } from "react";

export default function SignupForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const router = useRouter();

  const inputClass =
    "w-full rounded-[var(--radius)] border border-border bg-surface px-3.5 py-2.5 text-sm text-fg outline-none placeholder:text-fg-muted focus:border-accent";

  return (
    <div className="mt-8 w-full rounded-[var(--radius-lg)] border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={`mb-3 ${inputClass}`}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={`mb-3 ${inputClass}`}
      />

      <div className="relative mb-3">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`pr-16 ${inputClass}`}
        />
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-accent hover:underline"
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      <div className="relative mb-4">
        <input
          type={showConfirm ? "text" : "password"}
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className={`pr-16 ${inputClass}`}
        />
        <button
          type="button"
          onClick={() => setShowConfirm((prev) => !prev)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-accent hover:underline"
        >
          {showConfirm ? "Hide" : "Show"}
        </button>
      </div>

      <button
        onClick={async () => {
          if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
          }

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
            alert(error.message);
          }
        }}
        className="w-full rounded-[var(--radius)] bg-accent py-2.5 text-sm font-semibold text-fg-on-accent transition hover:opacity-90"
      >
        Sign Up
      </button>

      <p className="mt-4 text-center text-sm text-fg-body">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-accent hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}
