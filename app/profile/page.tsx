"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import AuthGuard from "@/components/common/AuthGuard";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  EmailAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  updatePassword,
} from "firebase/auth";

export default function ProfilePage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const [loadingProfile, setLoadingProfile] = useState(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoadingProfile(false);
        return;
      }

      try {
        const docRef = doc(db, "users", user.uid, "profile", "info");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setFullName(data.name || "");
          setAddress(data.address || "");
          setContactNumber(data.contact || "");
          if (data.photoUrl) {
            setPhotoPreview(data.photoUrl);
          }
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoadingProfile(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const inputClass =
    "w-full rounded-[var(--radius)] border border-border bg-surface px-3.5 py-2.5 text-sm text-fg outline-none placeholder:text-fg-muted focus:border-accent";

  if (loadingProfile) {
    return (
      <AuthGuard>
        <div className="flex min-h-screen items-center justify-center bg-canvas">
          <span className="text-sm text-fg-muted">Loading profile…</span>
        </div>
      </AuthGuard>
    );
  }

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
              Profile
            </span>
            <div className="w-12" />
          </div>
        </header>

        <main className="mx-auto w-full max-w-3xl px-6 py-10">
          <section className="pb-8">
            <h1 className="text-3xl font-bold tracking-tight text-fg">
              Account information
            </h1>
            <p className="mt-3 text-[15px] leading-7 text-fg-body">
              Update your personal details and password. Changes are saved to
              your account.
            </p>
          </section>

          <section className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
            <div className="flex items-center gap-5">
              <div className="h-20 w-20 overflow-hidden rounded-full border border-border bg-surface-muted">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Profile"
                    className="block h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs font-medium text-fg-muted">
                    No photo
                  </div>
                )}
              </div>

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setPhotoPreview(reader.result as string);
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-[var(--radius)] border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg transition hover:border-accent hover:text-accent"
                >
                  Change photo
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3">
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Home Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Contact Number"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                className={inputClass}
              />

              <button
                onClick={async () => {
                  if (!auth.currentUser) {
                    alert("User not logged in");
                    return;
                  }

                  try {
                    await setDoc(
                      doc(db, "users", auth.currentUser.uid, "profile", "info"),
                      {
                        name: fullName,
                        address: address,
                        contact: contactNumber,
                        photoUrl: photoPreview,
                      },
                      { merge: true }
                    );

                    alert("Profile saved successfully");
                  } catch (error: any) {
                    alert(error.message);
                  }
                }}
                className="mt-2 rounded-[var(--radius)] bg-accent py-2.5 text-sm font-semibold text-fg-on-accent transition hover:opacity-90"
              >
                Save changes
              </button>
            </div>
          </section>

          <section className="mt-6 rounded-[var(--radius-lg)] border border-border bg-surface p-6">
            <h2 className="text-base font-semibold tracking-tight text-fg">
              Change password
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-3">
              <input
                type="password"
                placeholder="Current Password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className={inputClass}
              />
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className={inputClass}
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                className={inputClass}
              />

              <button
                onClick={async () => {
                  if (!auth.currentUser || !auth.currentUser.email) {
                    alert("User not logged in");
                    return;
                  }

                  if (newPassword !== confirmNewPassword) {
                    alert("New passwords do not match");
                    return;
                  }

                  try {
                    const credential = EmailAuthProvider.credential(
                      auth.currentUser.email,
                      currentPassword
                    );

                    await reauthenticateWithCredential(
                      auth.currentUser,
                      credential
                    );
                    await updatePassword(auth.currentUser, newPassword);

                    alert("Password updated successfully");

                    setCurrentPassword("");
                    setNewPassword("");
                    setConfirmNewPassword("");
                  } catch (error: any) {
                    alert(error.message);
                  }
                }}
                className="mt-2 rounded-[var(--radius)] bg-accent py-2.5 text-sm font-semibold text-fg-on-accent transition hover:opacity-90"
              >
                Update password
              </button>
            </div>
          </section>
        </main>
      </div>
    </AuthGuard>
  );
}
