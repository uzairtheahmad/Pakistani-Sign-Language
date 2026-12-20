import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import SignupForm from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "Sign up free – learn sign language online",
  description: "Create a free account to learn Pakistan Sign Language online: the sign language alphabet in Urdu and English, basic sign language words, video tutorials and games.",
  alternates: { canonical: "/signup" },
};

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Free for every student and teacher."
    >
      <SignupForm />
    </AuthShell>
  );
}
