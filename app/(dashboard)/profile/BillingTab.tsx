"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Coins, FlaskConical, GraduationCap, ReceiptText, Sparkles, Timer } from "lucide-react";
import { useSessionUser } from "@/app/components/SessionProvider";
import { Dialog } from "@/app/components/ui/Dialog";
import { PurchaseDialog } from "@/app/components/ui/Purchase";
import { topUpIds, type ProductId } from "@/lib/plans";
import { formatAud, usePricing } from "@/lib/store/pricing";
import { formatDate, formatDateTime } from "@/lib/progress";
import { useEntitlements, type Payment } from "@/lib/store/account";
import { usePublished } from "@/lib/store/content";
import { Card, CardHead } from "./ProfileCard";

export function BillingTab({ updated }: { updated: boolean }) {
  const user = useSessionUser();
  const entitlements = useEntitlements(user);
  const cases = usePublished("cases");
  const products = usePricing().products;
  const { account, examiner, plan } = entitlements;
  const [buying, setBuying] = useState<ProductId | null>(null);
  const [receipt, setReceipt] = useState<Payment | null>(null);

  const ledger = [
    ...(examiner.planAllowance ? [{ key: "plan", at: entitlements.startedAt ?? "", label: `${plan.name} allowance`, change: examiner.planAllowance }] : []),
    ...account.grants.map((grant) => ({ key: grant.id, at: grant.createdAt, label: grant.label, change: grant.amount })),
    ...account.attempts.map((attempt) => ({ key: attempt.id, at: attempt.startedAt, label: `Examiner attempt — ${cases.find((item) => item.id === attempt.caseId)?.code ?? attempt.caseId}${attempt.status === "active" ? " (in progress)" : ""}`, change: -1 })),
  ].sort((a, b) => b.at.localeCompare(a.at));

  return (
    <>
      {updated && <p role="status" className="pf-alert">Your access has been updated to {plan.name} (demo — no payment was processed).</p>}
      <p className="pf-alert" style={{ display: "flex", gap: 8, alignItems: "flex-start", borderColor: "rgba(56,189,248,.3)", color: "#bae6fd", background: "rgba(56,189,248,.06)" }}><FlaskConical size={16} style={{ flex: "none", marginTop: 2 }} /> All purchases, receipts and token grants here are simulated for the Phase 1 demo. No payment provider is connected and no card details are collected.</p>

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
                <button type="button" onClick={() => setBuying(id)} className="pf-btn secondary sm">Buy (demo)</button>
              </div>
            ))}
            <div className="pf-offer elite">
              <b><Sparkles size={15} /> Exam Elite™</b>
              <span>{products["exam-elite"].tokens} attempts · {formatAud(products["exam-elite"].priceAud)} one-time</span>
              <button type="button" onClick={() => setBuying("exam-elite")} className="pf-btn violet sm">Buy (demo)</button>
            </div>
          </div>
        </Card>

        <Card className="pf-wide">
          <CardHead icon={ReceiptText} title="Payment history" hint="Demo receipts for simulated purchases." />
          {account.payments.length ? (
            <div style={{ marginTop: 12 }}>{account.payments.map((payment) => (
              <div key={payment.id} className="pf-history-row">
                <span>{formatDate(payment.createdAt)}</span>
                <span>{payment.item}{payment.sample && <span className="pf-badge plain" style={{ marginLeft: 8 }}>Sample</span>}</span>
                <b>{formatAud(payment.amountAud)}</b>
                <button type="button" onClick={() => setReceipt(payment)} className="pf-link" aria-label={`View receipt ${payment.receipt}`}><ReceiptText size={16} /></button>
              </div>
            ))}</div>
          ) : <p className="pf-note" style={{ marginTop: 16 }}>No payments yet. Demo receipts appear here after simulated purchases.</p>}
        </Card>
      </div>

      {buying && <PurchaseDialog productId={buying} userId={user.id} open onClose={() => setBuying(null)} />}
      <Dialog open={!!receipt} onClose={() => setReceipt(null)} title="Demo receipt" description="Simulated purchase — no payment was taken.">
        {receipt && (
          <dl className="space-y-2 text-xs">
            {[["Receipt no.", receipt.receipt], ["Date", formatDateTime(receipt.createdAt)], ["Item", receipt.item], ["Amount", `${formatAud(receipt.amountAud)} (incl. GST)`], ["Account", user.email], ["Status", "Paid (demo)"]].map(([label, value]) => <div key={label} className="flex justify-between gap-4 border-b border-border-subtle pb-2"><dt className="text-white/55">{label}</dt><dd className="text-right font-semibold">{value}</dd></div>)}
          </dl>
        )}
      </Dialog>
    </>
  );
}
