import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/session";
import { getPlan } from "@/lib/plans";
import { PricingPlanCards } from "@/app/(marketing)/components/PricingPlans";
import { StepHeader } from "../StepHeader";

export const metadata: Metadata = { title: "Choose your access | WriteXrayReports" };

export default async function SubscriptionSelectionPage() {
  const user = await getCurrentUser();
  const changing = !!user?.onboarded;
  return (
    <>
      <StepHeader step={2} title={changing ? "Change your access" : "Choose your access"} description={changing ? `You're currently on ${getPlan(user?.plan).name}. Choose the option that fits your study plan.` : "Start free, or choose the pass that fits your semester. You can change this at any time."} />
      <PricingPlanCards className="mt-14" hrefFor={(plan) => `/checkout?plan=${plan}`} currentPlan={changing ? user?.plan : undefined} />
      {changing && <p className="mt-8 text-center text-sm"><Link href="/profile?tab=billing" className="font-semibold text-brand-400 hover:text-brand-300">← Back to Billing & Payments</Link></p>}
    </>
  );
}
