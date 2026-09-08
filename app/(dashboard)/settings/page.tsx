import { PhasePage, PageCard } from "@/app/components/PhasePage";

export default function SettingsPage() {
  return (
    <PhasePage eyebrow="Account · Settings" title="Your learning preferences" description="Keep the platform focused on the way you study and practise." userQuestion="How do I customise my experience?" primaryAction={{ label: "Return to dashboard", href: "/dashboard" }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <PageCard title="Reporting mode" description="Default to Coach Mode while learning new examination types." />
        <PageCard title="Progress reminders" description="Keep weekly practice and learning reminders enabled." />
        <PageCard title="Accessibility" description="Use clear contrast, consistent navigation and reduced distraction." />
        <PageCard title="Privacy" description="Control learning emails and account communication preferences." />
      </div>
    </PhasePage>
  );
}
