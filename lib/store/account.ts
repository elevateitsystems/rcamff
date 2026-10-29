"use client";

import { useMemo, useState } from "react";
import { getEntitlements, type Entitlements } from "@/lib/entitlements";
import { NEW_STUDENT_REWARD, REFERRER_REWARD, type PlanId, type ProductId } from "@/lib/plans";
import { readPricing, usePricing } from "./pricing";
import { sampleAccount } from "@/lib/seed";
import { createId, readValue, useStoredValue, writeValue } from "./local";
import { userPrefix } from "./reports";

// Simulated billing, Examiner tokens and Study Buddy referrals for Phase 1. Nothing here
// talks to a payment provider: "payments" are demo receipts stored in this browser.

export interface TokenGrant {
  id: string;
  source: "top-up" | "exam-elite" | "referral";
  amount: number;
  label: string;
  createdAt: string;
  sample?: boolean;
}

export interface Payment {
  id: string;
  receipt: string;
  item: string;
  amountAud: number;
  createdAt: string;
  sample?: boolean;
}

/** One Examiner Mode attempt. A token is consumed when the attempt is explicitly started. */
export interface ExamAttempt {
  id: string;
  caseId: string;
  startedAt: string;
  durationSeconds: number;
  status: "active" | "submitted";
  text: string;
  impression: string;
  reportId?: string;
  submittedAt?: string;
  timedOut?: boolean;
  sample?: boolean;
}

export interface Referral {
  id: string;
  name: string;
  email: string;
  status: "invited" | "joined";
  plan?: PlanId;
  createdAt: string;
  joinedAt?: string;
  sample?: boolean;
}

export interface AccountState {
  grants: TokenGrant[];
  payments: Payment[];
  attempts: ExamAttempt[];
  referrals: Referral[];
}

const accountKey = (userId: string) => `${userPrefix(userId)}account`;

export function useAccount(userId: string): AccountState {
  return useStoredValue(accountKey(userId), sampleAccount(userId));
}

function readAccount(userId: string) {
  return readValue(accountKey(userId), sampleAccount(userId));
}

function writeAccount(userId: string, changes: Partial<AccountState>) {
  writeValue(accountKey(userId), { ...readAccount(userId), ...changes });
}

function receiptNumber() {
  return `DEMO-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

/** Records a simulated payment (no card is charged). */
export function recordPayment(userId: string, item: string, amountAud: number) {
  const payment: Payment = { id: createId("pay"), receipt: receiptNumber(), item, amountAud, createdAt: new Date().toISOString() };
  writeAccount(userId, { payments: [payment, ...readAccount(userId).payments] });
  return payment;
}

/** Simulated purchase of Examiner top-ups or Exam Elite™: adds a demo receipt and the tokens. */
export function purchaseProduct(userId: string, productId: ProductId) {
  const product = readPricing().products[productId];
  const payment = recordPayment(userId, product.name, product.priceAud);
  const grant: TokenGrant = { id: createId("grt"), source: productId === "exam-elite" ? "exam-elite" : "top-up", amount: product.tokens, label: product.name, createdAt: payment.createdAt };
  writeAccount(userId, { grants: [grant, ...readAccount(userId).grants] });
  return { payment, grant };
}

export function examinerBalance(planAllowance: number, account: AccountState) {
  const bonus = account.grants.reduce((sum, grant) => sum + grant.amount, 0);
  const used = account.attempts.length;
  return { planAllowance, bonus, used, total: planAllowance + bonus, remaining: Math.max(0, planAllowance + bonus - used) };
}

export function attemptSecondsLeft(attempt: Pick<ExamAttempt, "startedAt" | "durationSeconds">, now: number) {
  return Math.max(0, Math.round((Date.parse(attempt.startedAt) + attempt.durationSeconds * 1000 - now) / 1000));
}

export function activeAttemptFor(account: AccountState, caseId: string) {
  return account.attempts.find((attempt) => attempt.caseId === caseId && attempt.status === "active") ?? null;
}

export type StartAttemptResult = { ok: true; attempt: ExamAttempt; charged: boolean } | { ok: false; error: string };

/**
 * Starts (or resumes) an Examiner attempt. Idempotent per case: while an attempt for the case is
 * still active it is returned without charging again, so double clicks, refreshes and navigation
 * can never deduct a second token.
 */
export function startExamAttempt(userId: string, caseId: string, durationSeconds: number, planAllowance: number): StartAttemptResult {
  const account = readAccount(userId);
  const existing = activeAttemptFor(account, caseId);
  if (existing) return { ok: true, attempt: existing, charged: false };
  if (examinerBalance(planAllowance, account).remaining <= 0) return { ok: false, error: "You have no Examiner attempts remaining. Top up to start an attempt." };
  const attempt: ExamAttempt = { id: createId("att"), caseId, startedAt: new Date().toISOString(), durationSeconds, status: "active", text: "", impression: "" };
  writeAccount(userId, { attempts: [attempt, ...account.attempts] });
  return { ok: true, attempt, charged: true };
}

export function readAttempt(userId: string, attemptId: string) {
  return readAccount(userId).attempts.find((attempt) => attempt.id === attemptId) ?? null;
}

export function updateAttempt(userId: string, attemptId: string, changes: Pick<ExamAttempt, "text" | "impression">) {
  const account = readAccount(userId);
  writeAccount(userId, { attempts: account.attempts.map((attempt) => (attempt.id === attemptId && attempt.status === "active" ? { ...attempt, ...changes } : attempt)) });
}

export function completeAttempt(userId: string, attemptId: string, reportId: string, timedOut: boolean) {
  const account = readAccount(userId);
  const submittedAt = new Date().toISOString();
  writeAccount(userId, { attempts: account.attempts.map((attempt) => (attempt.id === attemptId ? { ...attempt, status: "submitted", reportId, submittedAt, timedOut } : attempt)) });
}

export function inviteBuddy(userId: string, name: string, email: string) {
  const referral: Referral = { id: createId("ref"), name, email, status: "invited", createdAt: new Date().toISOString() };
  writeAccount(userId, { referrals: [referral, ...readAccount(userId).referrals] });
  return referral;
}

/** Simulates an invited buddy joining. Eligible passes reward the referrer with Examiner tokens. */
export function simulateBuddyJoin(userId: string, referralId: string, plan: PlanId) {
  const account = readAccount(userId);
  const referral = account.referrals.find((item) => item.id === referralId);
  if (!referral || referral.status === "joined") return null;
  const now = new Date().toISOString();
  const eligible = plan === "semester" || plan === "annual";
  const grants = eligible ? [{ id: createId("grt"), source: "referral" as const, amount: REFERRER_REWARD, label: `Study Buddy reward — ${referral.name} joined`, createdAt: now }, ...account.grants] : account.grants;
  writeAccount(userId, { grants, referrals: account.referrals.map((item) => (item.id === referralId ? { ...item, status: "joined", plan, joinedAt: now } : item)) });
  return { eligible, referrerReward: eligible ? REFERRER_REWARD : 0, newStudentReward: eligible ? NEW_STUDENT_REWARD : 0 };
}

/** Plan access + Examiner token balance, shared by every page that shows them. */
export function useEntitlements(user: { id: string; plan: PlanId; planStartedAt: string | null }): Entitlements & { account: AccountState } {
  const account = useAccount(user.id);
  const [now] = useState(() => Date.now());
  const { plans } = usePricing();
  return useMemo(() => ({ ...getEntitlements(user, account, now, plans[user.plan] ?? plans.free), account }), [user, account, now, plans]);
}
