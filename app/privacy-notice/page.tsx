import Link from "next/link";
import PrivacyNotice from "@/components/common/PrivacyNotice";

export const metadata = {
  title: "Privacy notice | Pakistan Sign Lang",
};

/**
 * Public copy of the privacy notice. The in-shell /privacy page sits behind the
 * login, which is the wrong place for the link on the signup form to land.
 * Both render the same content component.
 */
export default function PublicPrivacyPage() {
  return (
    <div className="page">
      <div className="shell-narrow py-12">
        <Link href="/" className="btn btn-sm mb-6">
          ← Home
        </Link>

        <h1 className="page-title">Privacy notice</h1>
        <p className="lede mt-3">
          What Pakistan Sign Lang stores, and what it deliberately does not.
        </p>

        <div className="mt-8">
          <PrivacyNotice />
        </div>
      </div>
    </div>
  );
}
