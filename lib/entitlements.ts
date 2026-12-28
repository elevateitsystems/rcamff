import type { CaseAccess } from "@/lib/demo-data";
import type { ReportMode } from "@/lib/feedback/engine";
import type { PlanDefinition } from "@/lib/plans";

// Display-side access rules. The backend enforces the same rules on every request (403 CASE_LOCKED,
// 422 COACH_LIMIT_REACHED / NO_EXAMINER_ATTEMPTS / EXAM_NOT_AVAILABLE); these only drive the UI.

interface ReportLike {
  caseId: string;
  mode: ReportMode;
}

/** Plan state and Examiner balance, as returned by GET /me/entitlements. */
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

/** Whether the case can be opened for reporting on the current access. Previewing is always allowed. */
export function caseLocked(entitlements: Entitlements, caseItem: { access: CaseAccess }) {
  return caseItem.access === "premium" && !entitlements.fullLibrary;
}

/** Why a new Coach Mode report can't be started/submitted for this case, or null. */
export function coachBlocker(entitlements: Entitlements, caseItem: { id: string; access: CaseAccess }, reports: ReportLike[]): string | null {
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
export function examBlocker(entitlements: Entitlements, caseItem: { access: CaseAccess; modes: ReportMode[] }): string | null {
  if (!caseItem.modes.includes("exam")) return "Examiner Mode isn't available for this case.";
  if (caseLocked(entitlements, caseItem)) return "This case is part of the full library. Choose a pass to unlock it.";
  if (entitlements.examiner.remaining <= 0) {
    return entitlements.examiner.total === 0
      ? "Examiner Mode needs Examiner attempts. They're included with the Semester Pass and Professional Annual, or available as top-ups."
      : "You've used all of your Examiner attempts. Top up to keep testing yourself, or keep practising in Coach Mode.";
  }
  return null;
}
