import { PhasePage, PageCard } from "@/app/components/PhasePage";

export default function SupportPage() {
  return (
    <PhasePage
      eyebrow="Contact & Support"
      title="How can we help?"
      description="Get help with your account, subscription, reporting workspace or learning resources."
      userQuestion="Where can I get help?"
      primaryAction={{ label: "Email support", href: "mailto:support@writexrayreports.com" }}
      secondaryAction={{ label: "Visit knowledge base", href: "/knowledge-base" }}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <PageCard title="Account help" description="Sign-in, profile and onboarding support." />
        <PageCard title="Subscription help" description="Plans, billing and access questions." />
        <PageCard title="Reporting help" description="Help using Coach Mode, Examiner Mode and feedback." />
      </div>
    </PhasePage>
  );
}
