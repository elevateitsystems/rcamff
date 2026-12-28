import type { Metadata } from "next";
import { LegalContact, LegalPageShell, TermsSections } from "../legal/LegalContent";

export const metadata: Metadata = {
  title: "Terms of Use | WriteXrayReports",
  description: "Terms of Use, Refund Policy, Educational Disclaimer, Copyright Notice and Cookie Policy for WriteXrayReports.",
};

export default function TermsPage() {
  return (
    <LegalPageShell eyebrow="Legal" title="Terms of Use" intro="The terms that apply when you create an account, purchase access or use WriteXrayReports, including our refund policy, educational disclaimer, copyright notice and cookie policy.">
      <TermsSections />
      <LegalContact />
    </LegalPageShell>
  );
}
