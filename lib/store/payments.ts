"use client";

import { invalidate, useQuery } from "@/lib/api/query";
import { adminApi } from "@/lib/api/services";
import type { AdminPaymentView } from "@/lib/api/types";

// Admin payments ledger (GET /admin/payments), refunds and goodwill Examiner-attempt adjustments.

export type AdminPayment = AdminPaymentView;
export type PaymentStatus = AdminPayment["status"];

export function usePayments(status: PaymentStatus | "all", search: string) {
  const q = search.trim();
  const key = `admin/payments?status=${status}&q=${q}`;
  return useQuery<AdminPayment[]>(key, () => adminApi.payments({ status: status === "all" ? undefined : status, q: q || undefined }));
}

/** Refunds a payment in full through Stripe. Tokens and pass days are reversed by the backend. */
export async function refundPayment(id: string) {
  const payment = await adminApi.refundPayment(id);
  invalidate("admin/payments");
  invalidate("admin/dashboard");
  invalidate("admin/members");
  return payment;
}

/** Adds (positive) or removes (negative) Examiner attempts for a member; the reason is kept in their billing history. */
export async function grantTokens(memberId: string, amount: number, label: string) {
  const result = await adminApi.grantTokens(memberId, amount, label);
  invalidate("admin/payments");
  return result;
}
