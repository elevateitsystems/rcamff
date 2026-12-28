import { redirect } from "next/navigation";

// Subscription, billing and Examiner attempts now live in Profile → Billing & Payments.
export default async function SubscriptionManagementPage({ searchParams }: { searchParams: Promise<{ updated?: string }> }) {
  const { updated } = await searchParams;
  redirect(`/profile?tab=billing${updated === "1" ? "&updated=1" : ""}`);
}
