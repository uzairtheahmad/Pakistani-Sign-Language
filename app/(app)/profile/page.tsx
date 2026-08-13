"use client";

import { useEffect, useRef, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { useCurrentUser } from "@/components/common/useCurrentUser";
import { useModal } from "@/components/common/ModalProvider";
import PageHeader from "@/components/common/PageHeader";

export default function ProfilePage() {
  const modal = useModal();
  const { user, authReady } = useCurrentUser();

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
    async function loadProfile() {
      if (!user) {
        if (authReady) setLoadingProfile(false);
        return;
      }

      try {
        const snap = await getDoc(doc(db, "users", user.uid, "profile", "info"));

        if (snap.exists()) {
          const data = snap.data();
          setFullName(data.name || "");
          setAddress(data.address || "");
          setContactNumber(data.contact || "");
          if (data.photoUrl) setPhotoPreview(data.photoUrl);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoadingProfile(false);
      }
    }

    loadProfile();
  }, [user, authReady]);

  async function handleSaveProfile() {
    if (!user) {
      await modal.error("You are not signed in.");
      return;
    }

    try {
      await setDoc(
        doc(db, "users", user.uid, "profile", "info"),
        {
          name: fullName,
          address,
          contact: contactNumber,
          photoUrl: photoPreview,
        },
        { merge: true }
      );

      await modal.success("Profile saved.");
    } catch (error: any) {
      await modal.error(error.message);
    }
  }

  async function handleUpdatePassword() {
    if (!auth.currentUser || !auth.currentUser.email) {
      await modal.error("You are not signed in.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      await modal.error("The new passwords do not match.");
      return;
    }

    try {
      const credential = EmailAuthProvider.credential(
        auth.currentUser.email,
        currentPassword
      );

      await reauthenticateWithCredential(auth.currentUser, credential);
      await updatePassword(auth.currentUser, newPassword);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");

      await modal.success("Password updated.");
    } catch (error: any) {
      await modal.error(error.message);
    }
  }

  if (loadingProfile) {
    return (
      <>
        <PageHeader title="Profile" />
        <p className="muted">Loading your details…</p>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Profile"
        description="Your details and password. Changes are saved to your account."
      />

      <section className="card">
        <div className="flex items-center gap-5">
          <div className="h-20 w-20 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface-2)]">
            {photoPreview ? (
              <img
                src={photoPreview}
                alt=""
                className="block h-full w-full object-cover"
              />
            ) : (
              <div className="faint flex h-full w-full items-center justify-center text-xs">
                No photo
              </div>
            )}
          </div>

          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              suppressHydrationWarning
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;

                const reader = new FileReader();
                reader.onloadend = () =>
                  setPhotoPreview(reader.result as string);
                reader.readAsDataURL(file);
              }}
            />
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => fileInputRef.current?.click()}
              className="btn btn-sm"
            >
              Change photo
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <label className="field-label" htmlFor="profile-name">
              Full name
            </label>
            <input
              id="profile-name"
              type="text"
              suppressHydrationWarning
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              className="input"
            />
          </div>

          <div>
            <label className="field-label" htmlFor="profile-address">
              Home address
            </label>
            <input
              id="profile-address"
              type="text"
              suppressHydrationWarning
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              className="input"
            />
          </div>

          <div>
            <label className="field-label" htmlFor="profile-contact">
              Contact number
            </label>
            <input
              id="profile-contact"
              type="text"
              suppressHydrationWarning
              value={contactNumber}
              onChange={(event) => setContactNumber(event.target.value)}
              className="input"
            />
          </div>

          <button
            type="button"
            suppressHydrationWarning
            onClick={handleSaveProfile}
            className="btn btn-primary"
          >
            Save changes
          </button>
        </div>
      </section>

      <section className="card mt-6">
        <h2 className="section-title">Change password</h2>

        <div className="mt-4 space-y-4">
          <div>
            <label className="field-label" htmlFor="current-password">
              Current password
            </label>
            <input
              id="current-password"
              type="password"
              suppressHydrationWarning
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              className="input"
            />
          </div>

          <div>
            <label className="field-label" htmlFor="new-password">
              New password
            </label>
            <input
              id="new-password"
              type="password"
              suppressHydrationWarning
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              className="input"
            />
          </div>

          <div>
            <label className="field-label" htmlFor="confirm-password">
              Confirm new password
            </label>
            <input
              id="confirm-password"
              type="password"
              suppressHydrationWarning
              value={confirmNewPassword}
              onChange={(event) => setConfirmNewPassword(event.target.value)}
              className="input"
            />
          </div>

          <button
            type="button"
            suppressHydrationWarning
            onClick={handleUpdatePassword}
            className="btn btn-primary"
          >
            Update password
          </button>
        </div>
      </section>
    </>
  );
}
