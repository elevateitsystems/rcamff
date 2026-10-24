import type { Metadata } from "next";
import { LegalContact, LegalPageShell, PrivacySections } from "../legal/LegalContent";

export const metadata: Metadata = {
  title: "Privacy Policy | WriteXrayReports",
  description: "How WriteXrayReports collects, uses and protects your account and learning data.",
};

export default function PrivacyPage() {
  return (
    <LegalPageShell eyebrow="Legal" title="Privacy Policy" intro="How WriteXrayReports handles your account details, learning activity and the reports you submit.">
      <PrivacySections />
      <LegalContact />
    </LegalPageShell>
  );
}
