import { PhasePage, PageCard } from "@/app/components/PhasePage";

const planNames: Record<string, string> = {
  free: "Free",
  semester: "Semester Pass",
  monthly: "Monthly",
  annual: "Annual",
};

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan = "free" } = await searchParams;
  const selectedPlan = planNames[plan] ?? planNames.free;

  return (
    <PhasePage
      eyebrow="Checkout"
      title="Confirm your access"
      description="Review your selection and continue to your student dashboard."
      primaryAction={{ label: "Confirm and continue", href: "/dashboard" }}
      secondaryAction={{ label: "Change plan", href: "/subscription" }}
    >
      <PageCard title={selectedPlan} description="Your selected WriteXrayReports access option. Secure payment details are collected only when required." />
    </PhasePage>
  );
}
