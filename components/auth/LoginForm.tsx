"use client";

import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";

import Link from "next/link";
import { useState } from "react";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  return (
    <div className="mt-8 w-full rounded-[var(--radius-lg)] border border-border bg-surface p-6 shadow-[var(--shadow-card)]">
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="mb-3 w-full rounded-[var(--radius)] border border-border bg-surface px-3.5 py-2.5 text-sm text-fg outline-none placeholder:text-fg-muted focus:border-accent"
      />

      <div className="relative mb-4">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-[var(--radius)] border border-border bg-surface px-3.5 py-2.5 pr-16 text-sm text-fg outline-none placeholder:text-fg-muted focus:border-accent"
        />
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-accent hover:underline"
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      <button
        onClick={async () => {
          try {
            const userCredential = await signInWithEmailAndPassword(
              auth,
              email,
              password
            );

            if (!userCredential.user.emailVerified) {
              alert("Please verify your email first.");
              return;
            }

            router.push("/home");
          } catch (error: any) {
            alert(error.message);
          }
        }}
        className="w-full rounded-[var(--radius)] bg-accent py-2.5 text-sm font-semibold text-fg-on-accent transition hover:opacity-90"
      >
        Login
      </button>

      <p className="mt-4 text-center text-sm text-fg-body">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="font-medium text-accent hover:underline">
          Sign Up
        </Link>
      </p>
    </div>
  );
}
