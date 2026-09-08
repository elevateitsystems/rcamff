import { PhasePage, PageCard } from "@/app/components/PhasePage";

export default function SubscriptionSelectionPage() {
  return (
    <PhasePage
      eyebrow="Welcome · Step 2 of 2"
      title="Choose your access"
      description="Start free or choose the access period that fits your study schedule."
      userQuestion="Which access option is right for me?"
      width="wide"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <PageCard title="Free · $0" description="Get started with three reports per day." href="/checkout?plan=free" />
        <PageCard title="Semester Pass · $49" description="120 days of unlimited practice." href="/checkout?plan=semester" />
        <PageCard title="Monthly · $12" description="Flexible monthly access." href="/checkout?plan=monthly" />
        <PageCard title="Annual · $99" description="A full year of unlimited practice." href="/checkout?plan=annual" />
      </div>
    </PhasePage>
  );
}
