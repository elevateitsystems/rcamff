"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ShieldCheck, Sparkles } from "lucide-react";
import type { ProductId } from "@/lib/plans";
import { formatAud, usePricing } from "@/lib/store/pricing";
import { errorMessage } from "@/lib/api/errors";
import { checkoutProduct } from "@/lib/store/account";
import { useOptionalSessionUser } from "@/app/components/SessionProvider";
import { ConfirmDialog } from "./Dialog";

/** Checkout for top-ups and Exam Elite™: confirms the item, then hands over to Stripe Checkout. */
export function PurchaseDialog({ productId, open, onClose }: { productId: ProductId; userId?: string; open: boolean; onClose: () => void; onPurchased?: () => void }) {
  const product = usePricing().products[productId];
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const elite = productId === "exam-elite";
  const pay = async () => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const { checkoutUrl } = await checkoutProduct(productId);
      if (!checkoutUrl) throw new Error("Checkout could not be started. Please try again.");
      // Tokens are added by the backend when Stripe confirms the payment.
      window.location.assign(checkoutUrl);
    } catch (reason) {
      setError(errorMessage(reason, "Checkout could not be started. Please try again."));
      setBusy(false);
    }
  };
  return (
    <ConfirmDialog
      open={open}
      tone={elite ? "exam" : "brand"}
      busy={busy}
      title={`Buy ${product.name}`}
      description="You'll continue to Stripe to pay securely. Your attempts are added as soon as the payment is confirmed."
      confirmLabel={`Continue to payment · ${formatAud(product.priceAud)}`}
      onCancel={() => { setError(""); onClose(); }}
      onConfirm={pay}
    >
      <div className="rounded-xl border border-border-subtle bg-background p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-white">{elite && <Sparkles className="h-4 w-4 text-[#cfa6ff]" />}{product.name}</p>
            <p className="mt-1 text-xs text-white/60">{product.description}</p>
          </div>
          <p className="shrink-0 text-lg font-bold text-white">{formatAud(product.priceAud)}</p>
        </div>
        <p className="mt-3 border-t border-border-subtle pt-3 text-xs text-white/65">Adds <b className="text-white">{product.tokens}</b> non-expiring Examiner attempt{product.tokens === 1 ? "" : "s"} to your balance.</p>
      </div>
      <p className="mt-3 flex items-start gap-2 text-[11px] leading-5 text-white/55"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400" />Payments are processed by Stripe. Your receipt appears in Profile → Billing & Payments.</p>
      {error && <p role="alert" className="mt-3 rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">{error}</p>}
    </ConfirmDialog>
  );
}

/** Buy button that works on public pages: signed-out visitors are sent to log in first. */
export function PurchaseButton({ productId, className, children, redirectTo = "/pricing" }: { productId: ProductId; className: string; children: ReactNode; redirectTo?: string }) {
  const user = useOptionalSessionUser();
  const [open, setOpen] = useState(false);
  if (!user) return <Link href={`/login?redirectTo=${encodeURIComponent(redirectTo)}`} className={className}>{children}</Link>;
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>{children}</button>
      <PurchaseDialog productId={productId} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
