"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, RotateCcw, Search } from "lucide-react";
import { BrandLoader } from "@/app/components/ui/BrandLoader";
import { Dialog } from "@/app/components/ui/Dialog";
import { errorMessage } from "@/lib/api/errors";
import { formatDateTime } from "@/lib/progress";
import { formatAud } from "@/lib/store/pricing";
import { refundPayment, usePayments, type AdminPayment, type PaymentStatus } from "@/lib/store/payments";

const fieldClass = "w-full rounded-lg border border-border-subtle bg-background px-3 py-2.5 text-sm text-white outline-none focus:border-brand-400";
const statuses: Array<{ id: PaymentStatus | "all"; label: string }> = [
  { id: "all", label: "All payments" }, { id: "paid", label: "Paid" }, { id: "pending", label: "Pending" },
  { id: "failed", label: "Failed" }, { id: "canceled", label: "Canceled" }, { id: "refunded", label: "Refunded" },
];
const statusTone: Record<PaymentStatus, string> = {
  paid: "bg-brand-400/15 text-brand-300", pending: "bg-amber-400/15 text-amber-300", failed: "bg-red-500/15 text-red-300",
  canceled: "bg-white/10 text-white/60", refunded: "bg-sky-400/15 text-sky-300",
};

export default function AdminPaymentsPage() {
  const [status, setStatus] = useState<PaymentStatus | "all">("all");
  const [search, setSearch] = useState("");
  const [pendingRefund, setPendingRefund] = useState<AdminPayment | null>(null);
  const [refunding, setRefunding] = useState(false);
  const [error, setError] = useState("");
  const payments = usePayments(status, search);
  const rows = payments.data ?? [];

  const confirmRefund = async () => {
    if (!pendingRefund || refunding) return;
    setRefunding(true);
    setError("");
    try {
      await refundPayment(pendingRefund.id);
      setPendingRefund(null);
    } catch (reason) {
      setPendingRefund(null);
      setError(errorMessage(reason, "The refund could not be completed. Please try again."));
    } finally {
      setRefunding(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 text-white sm:px-6 lg:px-8">
      <Link href="/admin/dashboard" className="inline-flex items-center gap-2 text-xs font-semibold text-brand-400"><ArrowLeft className="h-4 w-4" /> Admin Dashboard</Link>
      <p className="mt-4 text-xs font-bold uppercase tracking-wider text-brand-400">Admin · Payments</p>
      <h1 className="mt-2 text-3xl font-bold">Payments</h1>
      <p className="mt-2 max-w-2xl text-sm text-white/60">Every plan and Examiner purchase, newest first (up to 500). A refund goes back to the member through Stripe in full: the pass days and attempts from that purchase are reversed straight away and the member is emailed. Referral rewards are not reversed.</p>

      {error && <p role="alert" className="mt-5 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200">{error}</p>}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by member, email or receipt" aria-label="Search payments" className={`${fieldClass} pl-9`} /></label>
        <select value={status} onChange={(event) => setStatus(event.target.value as PaymentStatus | "all")} aria-label="Filter by status" className={`${fieldClass} sm:w-48`}>{statuses.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select>
      </div>

      <div className="mt-3 overflow-x-auto rounded-xl border border-border-subtle bg-surface">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b border-border-subtle text-[10px] uppercase tracking-wider text-white/50"><tr><th className="px-3 py-3">Receipt</th><th className="px-3 py-3">Member</th><th className="px-3 py-3">Item</th><th className="px-3 py-3">Amount</th><th className="px-3 py-3">Status</th><th className="px-3 py-3 text-right">Actions</th></tr></thead>
          <tbody className="divide-y divide-border-subtle">
            {payments.loading ? <tr><td colSpan={6} className="px-3 py-6 text-center"><BrandLoader variant="inline" label="Loading payments" /></td></tr>
              : payments.error && !payments.data ? <tr><td colSpan={6} className="px-3 py-8 text-center text-xs text-red-200">{errorMessage(payments.error, "We couldn't load the payments.")} <button type="button" onClick={() => payments.refetch()} className="font-semibold underline">Try again</button></td></tr>
              : rows.length === 0 ? <tr><td colSpan={6} className="px-3 py-8 text-center text-xs text-white/50">No payments match.</td></tr>
              : rows.map((payment) => (
                <tr key={payment.id} className="align-middle">
                  <td className="whitespace-nowrap px-3 py-3 text-[11px] leading-5"><span className="font-semibold text-white">{payment.receipt}</span><br /><span className="text-white/50">{formatDateTime(payment.createdAt)}</span></td>
                  <td className="px-3 py-3"><p className="font-semibold">{payment.member.name}</p><p className="max-w-[240px] truncate text-[11px] text-white/55" title={payment.member.email}>{payment.member.email}</p></td>
                  <td className="px-3 py-3 text-[11px] leading-5 text-white/70">{payment.item}<br /><span className="text-white/50">{payment.itemType === "plan" ? "Pass" : "Product"}{payment.tokens ? ` · ${payment.tokens} attempt${payment.tokens === 1 ? "" : "s"}` : ""}</span></td>
                  <td className="whitespace-nowrap px-3 py-3 font-semibold">{formatAud(payment.amountAud)}</td>
                  <td className="px-3 py-3"><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold capitalize ${statusTone[payment.status]}`}>{payment.status}</span>{payment.refundedAt && <p className="mt-1 text-[10px] text-white/45">Refunded {formatDateTime(payment.refundedAt)}</p>}</td>
                  <td className="px-3 py-3 text-right">{payment.status === "paid" ? <button type="button" onClick={() => setPendingRefund(payment)} className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] font-semibold text-red-300 hover:bg-red-500/10"><RotateCcw className="h-3.5 w-3.5" /> Refund</button> : <span className="px-3 py-1.5 text-[11px] text-white/35">—</span>}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {!payments.loading && payments.data && <p className="mt-3 text-[11px] text-white/45">{rows.length} payment{rows.length === 1 ? "" : "s"} shown.</p>}

      <Dialog
        open={!!pendingRefund}
        onClose={() => (refunding ? undefined : setPendingRefund(null))}
        tone="danger"
        title="Refund this payment?"
        description={pendingRefund ? <>Refund <b>{formatAud(pendingRefund.amountAud)}</b> for <b>{pendingRefund.item}</b> to {pendingRefund.member.name} ({pendingRefund.member.email}) through Stripe. This reverses the purchase immediately and cannot be undone.</> : undefined}
        footer={<><button type="button" onClick={() => setPendingRefund(null)} disabled={refunding} className="rounded-lg border border-border-subtle px-4 py-2 text-xs font-semibold text-white/80 disabled:opacity-50">Cancel</button><button type="button" onClick={confirmRefund} disabled={refunding} className="rounded-lg bg-red-500 px-4 py-2 text-xs font-bold text-white hover:bg-red-400 disabled:opacity-50">{refunding ? "Refunding…" : "Refund payment"}</button></>}
      />
    </main>
  );
}
