"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ShieldCheck, Sparkles } from "lucide-react";
import type { ProductId } from "@/lib/plans";
import { formatAud, usePricing } from "@/lib/store/pricing";
import { purchaseProduct } from "@/lib/store/account";
import { useOptionalSessionUser } from "@/app/components/SessionProvider";
import { ConfirmDialog } from "./Dialog";
import { toast } from "./Toast";

/** Simulated checkout for top-ups and Exam Elite™. No card details are collected and nothing is charged. */
export function PurchaseDialog({ productId, userId, open, onClose, onPurchased }: { productId: ProductId; userId: string; open: boolean; onClose: () => void; onPurchased?: () => void }) {
  const product = usePricing().products[productId];
  const [busy, setBusy] = useState(false);
  const elite = productId === "exam-elite";
  return (
    <ConfirmDialog
      open={open}
      tone={elite ? "exam" : "brand"}
      busy={busy}
      title={`Confirm demo purchase: ${product.name}`}
      description="This is a simulated purchase for the Phase 1 demo. No payment provider is connected, no card details are collected and nothing is charged."
      confirmLabel={`Complete demo purchase · ${formatAud(product.priceAud)}`}
      onCancel={onClose}
      onConfirm={() => {
        setBusy(true);
        const { payment } = purchaseProduct(userId, productId);
        setBusy(false);
        onClose();
        onPurchased?.();
        toast(`Demo purchase complete — ${product.tokens} Examiner attempt${product.tokens === 1 ? "" : "s"} added (receipt ${payment.receipt}).`);
      }}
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
      <p className="mt-3 flex items-start gap-2 text-[11px] leading-5 text-white/55"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400" />A demo receipt will appear in Profile → Billing & Payments.</p>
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
      <PurchaseDialog productId={productId} userId={user.id} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
