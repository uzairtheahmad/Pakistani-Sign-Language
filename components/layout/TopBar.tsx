"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { FaSignOutAlt, FaUser } from "react-icons/fa";
import { auth, db } from "@/lib/firebase";
import SkyMark from "@/components/brand/SkyMark";
import AppearanceToggle from "@/components/theme/AppearanceToggle";
import { useCurrentUser } from "@/components/common/useCurrentUser";
import { useModal } from "@/components/common/ModalProvider";

export default function TopBar() {
  const router = useRouter();
  const modal = useModal();
  const { user } = useCurrentUser();

  const [name, setName] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = onSnapshot(
      doc(db, "users", user.uid, "profile", "info"),
      (snap) => {
        const data = snap.data();
        setName(data?.name || "");
        setPhoto(data?.photoUrl || null);
      },
      (error) => console.log(error)
    );

    return () => unsubscribe();
  }, [user]);

  const displayName = name || user?.email || "Signed in";

  async function handleLogout() {
    const confirmed = await modal.confirm("Log out of Pakistan Sign Lang?", {
      title: "Log out",
      confirmLabel: "Log out",
    });

    if (!confirmed) return;

    await signOut(auth);
    router.push("/login");
  }

  return (
    <header className="flex items-center justify-between gap-4 border-b-2 border-[var(--border)] bg-[var(--background)] px-6 py-3.5 lg:px-8">
      <div className="lg:hidden">
        <SkyMark href="/learning" showTagline={false} />
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[var(--accent)] font-[family-name:var(--font-heading)] text-base font-bold text-white shadow-[0_3px_0_var(--accent-deep)]">
          {photo ? (
            <img src={photo} alt="" className="h-full w-full object-cover" />
          ) : (
            displayName.slice(0, 1).toUpperCase()
          )}
        </div>
        <span className="hidden max-w-[14rem] truncate font-bold sm:inline">
          {displayName}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Link href="/profile" aria-label="Profile" className="btn btn-sm">
          <FaUser aria-hidden="true" />
        </Link>

        <AppearanceToggle compact />

        <button
          type="button"
          suppressHydrationWarning
          onClick={handleLogout}
          aria-label="Log out"
          className="btn btn-sm"
        >
          <FaSignOutAlt aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
