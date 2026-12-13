"use client";

import { useMemo } from "react";
import { useHasSession } from "@/lib/auth/store";
import type { Entitlements } from "@/lib/entitlements";
import { getQueryData, invalidate, setQueryData, useQuery } from "@/lib/api/query";
import { billingApi, practiceApi, referralApi } from "@/lib/api/services";
import type { AttemptListItem, AttemptResponse, BillingResponse, EntitlementsResponse, PaymentView, ReferralView, ReferralsResponse, TokenGrantView } from "@/lib/api/types";
import type { PlanId, ProductId } from "@/lib/plans";
import { reportSubmitted } from "./reports";

// Access, Examiner attempts, billing and Study Buddy referrals from the backend. Purchases go through
// Stripe Checkout (the backend activates passes and adds tokens when the payment webhook arrives).

export type TokenGrant = TokenGrantView;
export type Payment = PaymentView;
export type Referral = ReferralView;
/** One Examiner Mode attempt. A token is used when the attempt is explicitly started. */
export type ExamAttempt = AttemptListItem;

export interface AccountState {
  attempts: ExamAttempt[];
}

const ENTITLEMENTS_KEY = "me/entitlements";
const ATTEMPTS_KEY = "me/exam-attempts";
const BILLING_KEY = "me/billing";
const REFERRALS_KEY = "me/referrals";
const EMPTY_ATTEMPTS: ExamAttempt[] = [];

// ---- Server clock: Examiner timers run on the backend's wall clock. ----
let serverOffsetMs = 0;
function syncClock(serverNow: string | undefined) {
  const parsed = serverNow ? Date.parse(serverNow) : NaN;
  if (!Number.isNaN(parsed)) serverOffsetMs = parsed - Date.now();
}
/** Current time on the backend's clock (corrects a wrong device clock). */
export const serverTime = () => Date.now() + serverOffsetMs;

export function attemptSecondsLeft(attempt: { startedAt: string; durationSeconds: number }, now = serverTime()) {
  return Math.max(0, Math.round((Date.parse(attempt.startedAt) + attempt.durationSeconds * 1000 - now) / 1000));
}

export function activeAttemptFor(account: AccountState, caseId: string) {
  return account.attempts.find((attempt) => attempt.caseId === caseId && attempt.status === "active") ?? null;
}

const fetchEntitlements = () => billingApi.entitlements().then((data) => { syncClock(data.serverNow); return data; });
const fetchAttempts = () => practiceApi.attempts().then((data) => { syncClock(data.serverNow); return data.attempts; });

export type EntitlementsState = Entitlements & { account: AccountState; ready: boolean };

/** Plan access + Examiner token balance (GET /me/entitlements) and Examiner attempts, shared by every page that shows them. */
export function useEntitlements(user: { plan: PlanId; planStartedAt: string | null }): EntitlementsState {
  const hasSession = useHasSession();
  const entitlements = useQuery<EntitlementsResponse>(hasSession ? ENTITLEMENTS_KEY : null, fetchEntitlements);
  const attempts = useQuery<ExamAttempt[]>(hasSession ? ATTEMPTS_KEY : null, fetchAttempts);
  return useMemo(() => {
    const data = entitlements.data;
    const account = { attempts: attempts.data ?? EMPTY_ATTEMPTS };
    if (data) return { ...data, account, ready: !!attempts.data };
    // Until the backend answers, nothing is unlocked and no tokens are assumed.
    const placeholder: Entitlements = {
      plan: { id: user.plan, name: "", price: "", priceAud: 0, period: "", durationDays: null, fullLibrary: false, examinerAttempts: 0, summary: "" },
      planActive: false, startedAt: user.planStartedAt, endsAt: null, daysLeft: null, fullLibrary: false,
      examiner: { planAllowance: 0, bonus: 0, used: 0, total: 0, remaining: 0 },
    };
    return { ...placeholder, account, ready: false };
  }, [attempts.data, entitlements.data, user.plan, user.planStartedAt]);
}

export function refreshEntitlements() {
  invalidate(ENTITLEMENTS_KEY);
  invalidate(ATTEMPTS_KEY);
  invalidate(BILLING_KEY);
}

// ---- Billing (P3) ----
export function useBilling() {
  const hasSession = useHasSession();
  return useQuery<BillingResponse>(hasSession ? BILLING_KEY : null, billingApi.billing);
}

/** Starts Stripe Checkout for a pass. Free Access is applied immediately (no payment). */
export async function checkoutPlan(planId: PlanId) {
  const result = await billingApi.checkoutPlan(planId);
  if (!result.checkoutUrl) refreshEntitlements();
  return result;
}

/** Starts Stripe Checkout for Examiner top-ups or Exam Elite™. */
export async function checkoutProduct(productId: ProductId) {
  return billingApi.checkoutProduct(productId);
}

// ---- Examiner attempts (E1–E5) ----
export async function startExamAttempt(caseId: string) {
  const result = await practiceApi.startAttempt(caseId);
  syncClock(result.serverNow);
  setQueryData<AttemptResponse>(`me/exam-attempt/${result.attempt.id}`, result);
  invalidate(ATTEMPTS_KEY);
  invalidate(ENTITLEMENTS_KEY);
  return result;
}

export function useAttemptQuery(attemptId: string | null) {
  const hasSession = useHasSession();
  return useQuery<AttemptResponse>(hasSession && attemptId ? `me/exam-attempt/${attemptId}` : null, () => practiceApi.attempt(attemptId!).then((data) => { syncClock(data.serverNow); return data; }));
}

export async function saveAttempt(attemptId: string, text: string, impression: string) {
  const result = await practiceApi.saveAttempt(attemptId, text, impression);
  syncClock(result.serverNow);
  return result;
}

export async function submitAttempt(attemptId: string, body: { text: string; impression: string; timedOut: boolean }) {
  const result = await practiceApi.submitAttempt(attemptId, body);
  reportSubmitted(result.report);
  invalidate(ATTEMPTS_KEY);
  invalidate(`me/exam-attempt/${attemptId}`);
  return result;
}

// ---- Study Buddy (B1–B2) ----
export function useReferrals() {
  const hasSession = useHasSession();
  return useQuery<ReferralsResponse>(hasSession ? REFERRALS_KEY : null, referralApi.overview);
}

export async function inviteBuddy(name: string, email: string) {
  const referral = await referralApi.invite(name, email);
  const current = getQueryData<ReferralsResponse>(REFERRALS_KEY);
  if (current) setQueryData<ReferralsResponse>(REFERRALS_KEY, { ...current, referrals: [referral, ...current.referrals] });
  invalidate(REFERRALS_KEY);
  return referral;
}
