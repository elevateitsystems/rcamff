import { PhasePage, PageCard } from "@/app/components/PhasePage";

export default function OnboardingPage() {
  return (
    <PhasePage
      eyebrow="Welcome · Step 1 of 2"
      title="Set up your learning experience"
      description="Tell us what you are preparing for so your dashboard can prioritise the right cases and resources."
      userQuestion="How do I get started?"
      primaryAction={{ label: "Choose access", href: "/subscription" }}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <PageCard title="Your discipline" description="Radiography, chiropractic or podiatry." />
        <PageCard title="Your experience" description="Choose the level that best matches your current study." />
        <PageCard title="Your goal" description="Build confidence, prepare for placement or practise for an exam." />
      </div>
    </PhasePage>
  );
}
