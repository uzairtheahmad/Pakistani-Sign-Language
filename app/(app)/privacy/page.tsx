import PageHeader from "@/components/common/PageHeader";
import PrivacyNotice from "@/components/common/PrivacyNotice";

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy notice"
        description="What Pakistan Sign Lang stores, and what it deliberately does not."
      />

      <PrivacyNotice />
    </>
  );
}
