import type { CaseItem } from "@/lib/demo-data";
import type { ReportMode } from "@/lib/feedback/engine";
import { getPlan, type PlanDefinition, type PlanId } from "@/lib/plans";

interface AccountLike {
  grants: Array<{ amount: number }>;
  attempts: Array<unknown>;
}

interface ReportLike {
  caseId: string;
  mode: ReportMode;
}

export interface Entitlements {
  plan: PlanDefinition;
  planActive: boolean;
  startedAt: string | null;
  endsAt: string | null;
  daysLeft: number | null;
  /** Paid, unexpired pass: full library and unlimited Coach Mode. */
  fullLibrary: boolean;
  examiner: { planAllowance: number; bonus: number; used: number; total: number; remaining: number };
}

const DAY = 86_400_000;

export function getEntitlements(user: { plan: PlanId; planStartedAt: string | null }, account: AccountLike, now: number): Entitlements {
  const plan = getPlan(user.plan);
  const started = user.planStartedAt ? Date.parse(user.planStartedAt) : null;
  const ends = started !== null && plan.durationDays ? started + plan.durationDays * DAY : null;
  const planActive = ends === null || ends > now;
  const planAllowance = plan.examinerAttempts;
  const bonus = account.grants.reduce((sum, grant) => sum + grant.amount, 0);
  const used = account.attempts.length;
  return {
    plan,
    planActive,
    startedAt: user.planStartedAt,
    endsAt: ends === null ? null : new Date(ends).toISOString(),
    daysLeft: ends === null ? null : Math.max(0, Math.ceil((ends - now) / DAY)),
    fullLibrary: plan.fullLibrary && planActive,
    examiner: { planAllowance, bonus, used, total: planAllowance + bonus, remaining: Math.max(0, planAllowance + bonus - used) },
  };
}

/** Whether the case can be opened for reporting on the current access. Previewing is always allowed. */
export function caseLocked(entitlements: Entitlements, caseItem: Pick<CaseItem, "access">) {
  return caseItem.access === "premium" && !entitlements.fullLibrary;
}

/** Why a new Coach Mode report can't be started/submitted for this case, or null. */
export function coachBlocker(entitlements: Entitlements, caseItem: Pick<CaseItem, "id" | "access">, reports: ReportLike[]): string | null {
  if (caseLocked(entitlements, caseItem)) {
    return entitlements.plan.fullLibrary && !entitlements.planActive
      ? `Your ${entitlements.plan.name} has ended. Renew to keep practising the full case library.`
      : "This case is part of the full library. Free Access includes the Elbow and Knee cases.";
  }
  if (!entitlements.fullLibrary && reports.some((report) => report.caseId === caseItem.id && report.mode === "coach")) {
    return "You've completed this free case. Choose a pass to practise it again and unlock the full library.";
  }
  return null;
}

/** Why an Examiner attempt can't be started for this case, or null. */
export function examBlocker(entitlements: Entitlements, caseItem: Pick<CaseItem, "access" | "modes">): string | null {
  if (!caseItem.modes.includes("exam")) return "Examiner Mode isn't available for this case.";
  if (caseLocked(entitlements, caseItem)) return "This case is part of the full library. Choose a pass to unlock it.";
  if (entitlements.examiner.remaining <= 0) {
    return entitlements.examiner.total === 0
      ? "Examiner Mode needs Examiner attempts. They're included with the Semester Pass and Professional Annual, or available as top-ups."
      : "You've used all of your Examiner attempts. Top up to keep testing yourself, or keep practising in Coach Mode.";
  }
  return null;
}
