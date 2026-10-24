"use client";

import { confirmPlan } from "@/lib/actions/auth";
import { recordPayment } from "@/lib/store/account";

/** Confirms the simulated plan purchase. Paid passes leave a demo receipt in Billing & Payments. */
export function CheckoutForm({ userId, planId, planName, priceAud, label }: { userId: string; planId: string; planName: string; priceAud: number; label: string }) {
  return (
    <form action={confirmPlan} onSubmit={() => { if (priceAud > 0) recordPayment(userId, planName, priceAud); }} className="mt-6">
      <input type="hidden" name="plan" value={planId} />
      <button type="submit" className="flex h-12 w-full items-center justify-center rounded-xl bg-brand-500 text-sm font-bold text-background transition hover:brightness-110">{label}</button>
    </form>
  );
}
