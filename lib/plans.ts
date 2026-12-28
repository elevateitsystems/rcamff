// Phase 1 access options. Prices (AUD) and allowances mirror the Pricing page.
// Plan catalogue defaults — used only until the live pricing (GET /pricing) loads; purchases go through Stripe checkout.
export type PlanId = "free" | "semester" | "annual";

export interface PlanDefinition {
  id: PlanId;
  name: string;
  price: string;
  priceAud: number;
  period: string;
  durationDays: number | null;
  /** Free access covers the two free cases only; paid passes unlock the full library. */
  fullLibrary: boolean;
  examinerAttempts: number;
  summary: string;
}

export const plans: Record<PlanId, PlanDefinition> = {
  free: { id: "free", name: "Free Access", price: "$0", priceAud: 0, period: "Elbow + Knee cases", durationDays: null, fullLibrary: false, examinerAttempts: 0, summary: "Two complete cases — Elbow and Knee — with the full reporting and feedback workflow." },
  semester: { id: "semester", name: "Semester Pass", price: "AUD $99", priceAud: 99, period: "120 days", durationDays: 120, fullLibrary: true, examinerAttempts: 3, summary: "Unlimited Coach Mode across the full case library and 3 Examiner attempts." },
  annual: { id: "annual", name: "Professional Annual", price: "AUD $149", priceAud: 149, period: "1 year", durationDays: 365, fullLibrary: true, examinerAttempts: 5, summary: "Unlimited Coach Mode for a year and 5 Examiner attempts." },
};

export const planIds = Object.keys(plans) as PlanId[];

export function isPlanId(value: unknown): value is PlanId {
  return typeof value === "string" && value in plans;
}

export function getPlan(id: PlanId | null | undefined): PlanDefinition {
  return plans[id ?? "free"] ?? plans.free;
}

export type ProductId = "topup-1" | "topup-3" | "topup-5" | "exam-elite";

export interface ProductDefinition {
  id: ProductId;
  name: string;
  priceAud: number;
  tokens: number;
  description: string;
  expires: boolean;
}

export const products: Record<ProductId, ProductDefinition> = {
  "topup-1": { id: "topup-1", name: "Examiner Top-Up · 1 attempt", priceAud: 29, tokens: 1, description: "One additional Examiner attempt.", expires: false },
  "topup-3": { id: "topup-3", name: "Examiner Top-Up · 3 attempts", priceAud: 79, tokens: 3, description: "Three additional Examiner attempts.", expires: false },
  "topup-5": { id: "topup-5", name: "Examiner Top-Up · 5 attempts", priceAud: 119, tokens: 5, description: "Five additional Examiner attempts.", expires: false },
  "exam-elite": { id: "exam-elite", name: "Exam Elite™", priceAud: 499, tokens: 50, description: "50 non-expiring Examiner/OSCE attempts with advanced exam features.", expires: false },
};

export const topUpIds: ProductId[] = ["topup-1", "topup-3", "topup-5"];

export function isProductId(value: unknown): value is ProductId {
  return typeof value === "string" && value in products;
}

export const formatAud = (amount: number) => (amount === 0 ? "$0" : `AUD $${amount.toLocaleString("en-AU")}`);

/** Study Buddy referral rewards (granted by the backend). */
export const REFERRER_REWARD = 3;
export const NEW_STUDENT_REWARD = 2;

/** Default marketing feature lists shown on the pricing cards (editable by administrators). */
export const defaultPlanFeatures: Record<PlanId, string[]> = {
  free: ["Elbow case (WXR-ELB-001)", "Knee case (WXR-KNE-002)", "Full Coach Mode reporting workflow", "Structured feedback & marking breakdown", "Gold Standard comparison", "Free Reporting Toolkit, Glossary & Knowledge Base"],
  semester: ["Unlimited Coach Mode", "Full radiographic case library", "Basic + Series cases", "Full educational feedback", "Gold Standard comparison", "Rubric breakdown", "Progress Dashboard", "Learning Intelligence + Weakness Tracking", "Reporting Toolkit", "Full Glossary", "Full Knowledge Base", "Complete report history"],
  annual: ["Unlimited Coach Mode for 365 days", "Full radiographic case library", "Basic + Series cases", "Full educational feedback", "Gold Standard comparison", "Rubric breakdown", "Progress Dashboard", "Learning Intelligence + Weakness Tracking", "Reporting Toolkit", "Full Glossary", "Full Knowledge Base", "Complete report history", "Access to new standard cases and resources"],
};
