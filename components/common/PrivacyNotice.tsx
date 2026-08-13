export default function PrivacyNotice() {
  return (
    <>
      <section
        className="card"
        style={{
          borderColor: "var(--danger-border)",
          background: "var(--danger-soft)",
        }}
      >
        <h2 className="section-title">Before you rely on this</h2>
        <p className="mt-2 text-sm leading-6" style={{ color: "var(--danger)" }}>
          This page describes what the application currently does with data. It
          is not legal advice, and it is not a substitute for a reviewed privacy
          policy. It needs to be checked by someone qualified before this
          application is deployed anywhere it handles real student data at scale
          or on any paid footing.
        </p>
      </section>

      <section className="card mt-6">
        <h2 className="section-title">Your camera video never leaves the device</h2>

        <p className="lede mt-3">
          This is the most important thing on this page. When you practise a
          sign, the video from your camera is processed entirely inside your own
          browser. MediaPipe finds the position of your hand, and a small model
          running through ONNX Runtime classifies it. Both run locally, on your
          machine.
        </p>

        <p className="lede mt-4">
          No video, no images, and no hand positions are uploaded to any server.
          The only thing that is ever saved is the result: whether a sign was
          recognised, and what a test scored.
        </p>
      </section>

      <section className="card mt-6">
        <h2 className="section-title">What is stored on your account</h2>

        <ul className="lede mt-3 list-disc space-y-2 pl-5">
          <li>Your email address, which is how you sign in.</li>
          <li>
            Optionally, your name, home address, contact number and a profile
            photo, if you choose to fill them in on the profile page.
          </li>
          <li>Which lessons you have completed.</li>
          <li>Your test scores.</li>
          <li>Any cognitive analysis reports that have been generated.</li>
          <li>Your appearance preferences, meaning light or dark mode and the accent colour.</li>
        </ul>

        <p className="muted mt-4 text-sm">
          A note on profile photos: they are stored as base64 text directly
          inside the account document in Firestore, rather than in a separate
          file store. That works, but it means the photo is part of the same
          record as the rest of the profile.
        </p>
      </section>

      <section className="card mt-6">
        <h2 className="section-title">Cognitive reports are a teaching aid</h2>

        <p className="lede mt-3">
          The cognitive analysis feature combines a teacher&apos;s answers to a
          questionnaire with lesson and test progress. The result is a summary
          intended to help a teacher notice patterns and decide where to focus
          next.
        </p>

        <p className="lede mt-4">
          It is not a medical or psychological diagnosis, it is not a clinical
          assessment, and it should never be used as one. It has not been
          validated against any clinical instrument.
        </p>
      </section>

      <section className="card mt-6">
        <h2 className="section-title">Students, guardians and schools</h2>

        <p className="lede mt-3">
          Where this application is used with children or with students who
          cannot give informed consent themselves, consent should be obtained
          from a parent or guardian before an account is created. Schools using
          it should tell guardians what is recorded, which is the list above,
          and make clear that camera video is not part of it.
        </p>

        <p className="lede mt-4">
          An account and everything saved under it can be removed on request.
          Contact the project team or the institute.
        </p>
      </section>
    </>
  );
}
