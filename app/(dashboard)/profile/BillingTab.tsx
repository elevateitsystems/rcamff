"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Coins, GraduationCap, ReceiptText, Sparkles, Timer } from "lucide-react";
import { useSessionUser } from "@/app/components/SessionProvider";
import { Dialog } from "@/app/components/ui/Dialog";
import { PurchaseDialog } from "@/app/components/ui/Purchase";
import { topUpIds, type ProductId } from "@/lib/plans";
import { formatAud, usePricing } from "@/lib/store/pricing";
import { formatDate, formatDateTime } from "@/lib/progress";
import { refreshEntitlements, useBilling, useEntitlements, type Payment } from "@/lib/store/account";
import { refreshUser } from "@/lib/auth/store";
import { errorMessage } from "@/lib/api/errors";
import { Card, CardHead } from "./ProfileCard";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

const statusLabel: Record<Payment["status"], string> = { pending: "Pending", paid: "Paid", failed: "Failed", canceled: "Canceled", refunded: "Refunded" };

export function BillingTab({ updated, checkout }: { updated: boolean; checkout?: "canceled" | null }) {
  const user = useSessionUser();
  const entitlements = useEntitlements(user);
  const billing = useBilling();
  // Returning from Stripe: the webhook may land a moment after the redirect, so check again shortly.
  useEffect(() => {
    if (!updated) return;
    refreshEntitlements();
    refreshUser();
    const timer = window.setTimeout(() => { refreshEntitlements(); refreshUser(); }, 4000);
    return () => window.clearTimeout(timer);
  }, [updated]);
  const products = usePricing().products;
  const { examiner, plan } = entitlements;
  const payments = billing.data?.payments ?? [];
  const grants = billing.data?.grants ?? [];
  const attempts = billing.data?.attempts ?? [];
  // Passes bought through the backend appear as "plan" grants; older allowances only as the plan figure.
  const planGrants = grants.some((grant) => grant.source === "plan");
  const [buying, setBuying] = useState<ProductId | null>(null);
  const [receipt, setReceipt] = useState<Payment | null>(null);

  const ledger = [
    ...(examiner.planAllowance && !planGrants ? [{ key: "plan", at: entitlements.startedAt ?? "", label: `${plan.name} allowance`, change: examiner.planAllowance }] : []),
    ...grants.map((grant) => ({ key: grant.id, at: grant.createdAt, label: grant.label, change: grant.amount })),
    ...attempts.map((attempt) => ({ key: attempt.id, at: attempt.startedAt, label: `Examiner attempt — ${attempt.caseCode || attempt.caseId}${attempt.status === "active" ? " (in progress)" : ""}`, change: -1 })),
  ].sort((a, b) => b.at.localeCompare(a.at));

  return (
    <>
      {updated && <p role="status" className="pf-alert">Thank you — your payment is being confirmed. Your access and Examiner attempts update here as soon as Stripe confirms it.</p>}
      {checkout === "canceled" && <p role="status" className="pf-alert">Checkout was canceled — you haven&apos;t been charged.</p>}

      <div className="pf-grid pf-billing">
        <Card>
          <CardHead icon={GraduationCap} title="Current subscription" action={<span className="pf-badge">{entitlements.planActive ? "Active" : "Expired"}</span>} />
          <div className="pf-body pf-plan"><span className="pf-icon"><GraduationCap size={24} /></span><div><h3>{plan.name}</h3><p>{plan.summary}</p></div></div>
          <dl className="pf-details">
            <div><dt>Price</dt><dd>{plan.price} · {plan.period}</dd></div>
            <div><dt>Access started</dt><dd>{entitlements.startedAt ? formatDate(entitlements.startedAt) : "—"}</dd></div>
            <div><dt>Access expires</dt><dd>{entitlements.endsAt ? `${formatDate(entitlements.endsAt)} (${entitlements.daysLeft} days left)` : "No expiry"}</dd></div>
            <div><dt>Status</dt><dd>{entitlements.planActive ? "Active" : "Expired — free cases only"}</dd></div>
          </dl>
          <p className="pf-note" style={{ marginTop: 12 }}>Passes are one-time payments and don&apos;t renew automatically.</p>
          <div className="pf-actions"><Link href="/subscription" className="pf-btn primary">{plan.id === "free" ? "Upgrade" : "Change plan"} <ArrowRight size={16} /></Link><Link href="/pricing" className="pf-btn secondary">Compare plans</Link></div>
        </Card>

        <Card>
          <CardHead icon={Coins} title="Examiner attempts" hint="One attempt is used when you confirm the start of an Examiner session." action={<span className="pf-badge">{examiner.remaining} remaining</span>} />
          <div className="pf-stats">
            <div className="pf-stat"><b>{examiner.planAllowance}</b><span>From your plan</span></div>
            <div className="pf-stat purple"><b>{examiner.bonus}</b><span>Top-ups & rewards</span></div>
            <div className="pf-stat amber"><b>{examiner.used}</b><span>Used</span></div>
          </div>
          <div className="pf-meter" role="progressbar" aria-label="Examiner attempts remaining" aria-valuenow={examiner.remaining} aria-valuemin={0} aria-valuemax={examiner.total}><span style={{ width: `${examiner.total ? (examiner.remaining / examiner.total) * 100 : 0}%` }} /></div>
          {ledger.length > 0 && (
            <ul className="pf-list" style={{ maxHeight: 220, overflowY: "auto" }}>{ledger.map((entry) => (
              <li key={entry.key} className="pf-row" style={{ gridTemplateColumns: "minmax(0,1fr) auto", padding: "10px 0" }}>
                <div style={{ minWidth: 0 }}><b style={{ fontSize: 13 }}>{entry.label}</b><small>{entry.at ? formatDate(entry.at) : ""}</small></div>
                <span className="pf-score" style={entry.change < 0 ? { color: "#fca5a5", background: "rgba(248,113,113,.12)" } : undefined}>{entry.change > 0 ? `+${entry.change}` : entry.change}</span>
              </li>
            ))}</ul>
          )}
        </Card>

        <Card className="pf-wide">
          <CardHead icon={Timer} title="Top up Examiner attempts" hint="Non-expiring attempts you can use on any case you have access to." />
          <div className="pf-offer-grid">
            {topUpIds.map((id) => (
              <div key={id} className="pf-offer">
                <b>{products[id].tokens} attempt{products[id].tokens > 1 ? "s" : ""}</b>
                <span>{formatAud(products[id].priceAud)}</span>
                <button type="button" onClick={() => setBuying(id)} className="pf-btn secondary sm">Buy</button>
              </div>
            ))}
            <div className="pf-offer elite">
              <b><Sparkles size={15} /> Exam Elite™</b>
              <span>{products["exam-elite"].tokens} attempts · {formatAud(products["exam-elite"].priceAud)} one-time</span>
              <button type="button" onClick={() => setBuying("exam-elite")} className="pf-btn violet sm">Buy</button>
            </div>
          </div>
        </Card>

        <Card className="pf-wide">
          <CardHead icon={ReceiptText} title="Payment history" hint="Receipts for your purchases, processed by Stripe." />
          {billing.loading ? <BrandLoader variant="inline" label="Loading your payments" />
            : billing.error && !billing.data ? <p role="alert" className="pf-alert error" style={{ marginTop: 16 }}>{errorMessage(billing.error, "We couldn't load your payments.")}</p>
            : payments.length ? (
            <div style={{ marginTop: 12 }}>{payments.map((payment) => (
              <div key={payment.id} className="pf-history-row">
                <span>{formatDate(payment.createdAt)}</span>
                <span>{payment.item}{payment.status !== "paid" && <span className="pf-badge plain" style={{ marginLeft: 8 }}>{statusLabel[payment.status]}</span>}</span>
                <b>{formatAud(payment.amountAud)}</b>
                <button type="button" onClick={() => setReceipt(payment)} className="pf-link" aria-label={`View receipt ${payment.receipt}`}><ReceiptText size={16} /></button>
              </div>
            ))}</div>
          ) : <p className="pf-note" style={{ marginTop: 16 }}>No payments yet. Receipts appear here after you buy a pass or top-up.</p>}
        </Card>
      </div>

      {buying && <PurchaseDialog productId={buying} open onClose={() => setBuying(null)} />}
      <Dialog open={!!receipt} onClose={() => setReceipt(null)} title="Receipt" description={receipt ? `${receipt.item} · ${statusLabel[receipt.status]}` : undefined}>
        {receipt && (
          <dl className="space-y-2 text-xs">
            {[["Receipt no.", receipt.receipt], ["Date", formatDateTime(receipt.paidAt ?? receipt.createdAt)], ["Item", receipt.item], ["Amount", `${formatAud(receipt.amountAud)} (incl. GST)`], ["Account", user.email], ["Status", statusLabel[receipt.status]], ...(receipt.refundedAt ? [["Refunded", formatDateTime(receipt.refundedAt)]] : [])].map(([label, value]) => <div key={label} className="flex justify-between gap-4 border-b border-border-subtle pb-2"><dt className="text-white/55">{label}</dt><dd className="text-right font-semibold">{value}</dd></div>)}
          </dl>
        )}
      </Dialog>
    </>
  );
}
