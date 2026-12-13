"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { refreshUser } from "@/lib/auth/store";
import { errorMessage } from "@/lib/api/errors";
import { isPlanId } from "@/lib/plans";
import { checkoutPlan } from "@/lib/store/account";

/** Confirms the plan: paid passes continue to Stripe Checkout; Free Access is applied straight away. */
export function CheckoutForm({ planId, label }: { planId: string; label: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const confirm = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy || !isPlanId(planId)) return;
    setBusy(true);
    setError("");
    try {
      const result = await checkoutPlan(planId);
      if (result.checkoutUrl) {
        window.location.assign(result.checkoutUrl);
        return;
      }
      refreshUser();
      router.push("/profile?tab=billing");
    } catch (reason) {
      setError(errorMessage(reason, "Checkout could not be started. Please try again."));
      setBusy(false);
    }
  };

  return (
    <form onSubmit={confirm} className="mt-6">
      {error && <p role="alert" className="mb-3 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">{error}</p>}
      <button type="submit" disabled={busy} className="flex h-12 w-full items-center justify-center rounded-xl bg-brand-500 text-sm font-bold text-background transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60">{busy ? "Starting secure checkout…" : label}</button>
    </form>
  );
}
