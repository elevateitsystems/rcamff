"use client";

import Link from "next/link";
import { useSessionUser } from "@/app/components/SessionProvider";
import { usePricing } from "@/lib/store/pricing";
import { PricingPlanCards } from "@/app/(marketing)/components/PricingPlans";
import { StepHeader } from "../StepHeader";

export default function SubscriptionSelectionPage() {
  const user = useSessionUser();
  const { plans } = usePricing();
  return (
    <>
      <StepHeader title="Choose your access" description={`You're currently on ${plans[user.plan].name}. Choose the option that fits your study plan.`} />
      <PricingPlanCards className="mt-14" hrefFor={(plan) => `/checkout?plan=${plan}`} currentPlan={user.plan} />
      <p className="mt-8 text-center text-sm"><Link href="/profile?tab=billing" className="font-semibold text-brand-400 hover:text-brand-300">← Back to Billing & Payments</Link></p>
    </>
  );
}
