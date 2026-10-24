"use client";

import { useRouter } from "next/navigation";
import { updateUser } from "@/lib/auth/store";
import { isPlanId } from "@/lib/plans";
import { recordPayment } from "@/lib/store/account";

/** Confirms the simulated plan purchase. Paid passes leave a demo receipt in Billing & Payments. */
export function CheckoutForm({ userId, planId, planName, priceAud, label }: { userId: string; planId: string; planName: string; priceAud: number; label: string }) {
  const router = useRouter();
  const confirm = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isPlanId(planId)) return;
    if (priceAud > 0) recordPayment(userId, planName, priceAud);
    updateUser(userId, { plan: planId, planStartedAt: new Date().toISOString().slice(0, 10) });
    router.push("/profile?tab=billing&updated=1");
  };
  return (
    <form onSubmit={confirm} className="mt-6">
      <button type="submit" className="flex h-12 w-full items-center justify-center rounded-xl bg-brand-500 text-sm font-bold text-background transition hover:brightness-110">{label}</button>
    </form>
  );
}
