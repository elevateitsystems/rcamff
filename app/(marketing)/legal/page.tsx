import type { Metadata } from "next";
import { AllLegalSections, LegalContact, LegalPageShell } from "./LegalContent";

export const metadata: Metadata = {
  title: "Legal | WriteXrayReports",
  description: "Terms of Use, Refund Policy, Privacy Policy, Educational Disclaimer, Copyright Notice and Cookie Policy for WriteXrayReports.",
};

export default function LegalPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="WriteXrayReports — Legal"
      intro={<>
        <p className="font-semibold text-white/90">Welcome to WriteXrayReports.</p>
        <p>This page contains the Terms of Use, Refund Policy, Privacy Policy, Educational Disclaimer, Copyright Notice and Cookie Policy that apply when you access or use WriteXrayReports.</p>
        <p>By creating an account, purchasing access or using the platform, you agree to the applicable terms below.</p>
      </>}
    >
      <AllLegalSections />
      <LegalContact />
    </LegalPageShell>
  );
}
