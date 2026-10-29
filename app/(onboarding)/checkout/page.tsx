"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { useSessionUser } from "@/app/components/SessionProvider";
import { CheckoutForm } from "./CheckoutForm";
import { isPlanId } from "@/lib/plans";
import { usePricing } from "@/lib/store/pricing";
import { StepHeader } from "../StepHeader";

function Checkout() {
  const requested = useSearchParams().get("plan");
  const { plans } = usePricing();
  const plan = plans[isPlanId(requested) ? requested : "free"];
  const paid = plan.id !== "free";
  const user = useSessionUser();
  const includes = [
    plan.fullLibrary ? "Unlimited Coach Mode across the full case library" : "Two complete cases: Elbow and Knee",
    plan.examinerAttempts ? `${plan.examinerAttempts} Examiner attempts` : "Coach Mode practice (Examiner attempts available as top-ups)",
    "Structured feedback, marking breakdown and Gold Standard comparison",
    "Progress tracking, Reporting Toolkit, Glossary and Knowledge Base",
  ];

  return (
    <>
      <StepHeader title="Confirm your access" description="Review your selection and confirm. No payment is taken in this demo." />
      <section className="mx-auto mt-10 max-w-xl rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-400">{plan.name}</p><p className="mt-2 text-4xl font-bold">{plan.price}<span className="ml-2 text-sm font-medium text-white/50">{plan.period}</span></p></div>
          <Link href="/subscription" className="shrink-0 text-xs font-semibold text-brand-400 hover:text-brand-300">Change plan</Link>
        </div>
        <p className="mt-4 text-sm leading-6 text-white/65">{plan.summary}</p>
        <ul className="mt-6 space-y-3 border-t border-border-subtle pt-6 text-sm text-white/80">
          {includes.map((item) => <li key={item} className="flex items-start gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />{item}</li>)}
        </ul>
        {paid && <p className="mt-6 flex items-start gap-3 rounded-xl border border-border-subtle bg-background p-4 text-xs leading-5 text-white/60"><ShieldCheck className="h-5 w-5 shrink-0 text-brand-400" />Demo checkout: no payment provider is connected and no card details are collected. Confirming activates the pass without a charge and adds a demo receipt to Billing & Payments.</p>}
        <CheckoutForm userId={user.id} planId={plan.id} planName={plan.name} priceAud={plan.priceAud} label={paid ? `Confirm ${plan.name} (demo)` : "Start free"} />
      </section>
    </>
  );
}

export default function CheckoutPage() {
  return <Suspense fallback={null}><Checkout /></Suspense>;
}
