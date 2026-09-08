import { PhasePage, PageCard } from "@/app/components/PhasePage";

export default function SubscriptionManagementPage() {
  return (
    <PhasePage eyebrow="Account · Subscription" title="Manage your membership" description="Review your current access, billing cycle and available plan options." userQuestion="How do I manage my membership?" primaryAction={{ label: "Change access option", href: "/subscription" }} secondaryAction={{ label: "Contact support", href: "/support" }}>
      <div className="space-y-4">
        <PageCard title="Semester Pass · Active" description="Unlimited reports, Coach and Examiner modes, all cases and AI feedback." />
        <div className="grid gap-4 sm:grid-cols-2">
          <PageCard title="Renewal" description="Renews for $49 on 15 November 2026." />
          <PageCard title="Billing status" description="Paid · No outstanding balance." />
        </div>
        <div className="rounded-2xl border border-red-400/20 bg-red-500/5 p-5">
          <h2 className="text-sm font-bold text-white">Cancel subscription</h2>
          <p className="mt-2 text-xs leading-6 text-white/60">Cancellation stops renewal. Access continues until the end of the current period.</p>
          <button type="button" className="mt-4 rounded-xl border border-red-400/30 px-4 py-2 text-xs font-bold text-red-300 hover:bg-red-500/10">Cancel renewal</button>
        </div>
      </div>
    </PhasePage>
  );
}
