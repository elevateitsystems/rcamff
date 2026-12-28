// Request and response types for the WriteXrayReports backend (from the Swagger schemas at /api/docs).

import type { BodyRegion, CaseAccess, CaseType, CaseView, Difficulty, Profession } from "@/lib/demo-data";
import type { ReportDomain, ReportMode, ReportSections, FeedbackResult } from "@/lib/feedback/engine";
import type { Designation } from "@/lib/faculty";
import type { KnowledgeArticle } from "@/lib/content/knowledge-base";
import type { GlossaryTerm } from "@/lib/content/glossary";
import type { ToolkitResource } from "@/lib/content/toolkit";
import type { PlanDefinition, PlanId, ProductDefinition, ProductId } from "@/lib/plans";
import type { UserSettings } from "@/lib/store/settings";

export type PublishStatus = "published" | "draft";

// ---- Auth ----
export interface SessionUserView {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  accountType: "student" | "educator" | "professional" | null;
  profession: string;
  institution: string;
  studyYear: string;
  experience: string;
  goal: string;
  onboarded: boolean;
  plan: PlanId | null;
  planStartedAt: string | null;
  status: "active" | "suspended";
}
export interface UserResponse { user: SessionUserView }
export interface AuthTokensResponse {
  tokenType: string;
  accessToken: string;
  expiresIn: number;
  accessTokenExpiresAt: string;
  refreshToken: string;
  refreshTokenExpiresAt: string;
  user: SessionUserView;
}
export interface RegisterRequest {
  accountType?: "student";
  name: string;
  email: string;
  profession: string;
  institution: string;
  studyYear: string;
  password: string;
  confirmPassword: string;
  acceptedEducationalDisclaimer: boolean;
  acceptedTerms: boolean;
  referralCode?: string;
}
export interface OkResponse { ok: boolean }
export interface UpdateProfileRequest { name?: string; profession?: string; institution?: string; studyYear?: string; experience?: string }

// ---- Pricing / billing ----
export type PlanView = PlanDefinition & { features: string[] };
export interface PricingResponse { plans: Record<PlanId, PlanView>; products: Record<ProductId, ProductDefinition> }
export interface ExaminerBalance { planAllowance: number; bonus: number; used: number; total: number; remaining: number }
export interface EntitlementsResponse {
  plan: PlanView;
  planActive: boolean;
  startedAt: string | null;
  endsAt: string | null;
  daysLeft: number | null;
  fullLibrary: boolean;
  examiner: ExaminerBalance;
  serverNow: string;
}
export type PaymentStatus = "pending" | "paid" | "failed" | "canceled" | "refunded";
export interface PaymentView {
  id: string;
  receipt: string;
  item: string;
  itemType: "plan" | "product";
  itemId: string;
  amountAud: number;
  status: PaymentStatus;
  createdAt: string;
  paidAt: string | null;
  refundedAt: string | null;
}
export interface TokenGrantView { id: string; source: "plan" | "top-up" | "exam-elite" | "referral" | "admin"; amount: number; label: string; createdAt: string }
export interface AttemptSummary { id: string; caseId: string; caseCode: string; startedAt: string; status: "active" | "submitted" }
export interface BillingResponse { payments: PaymentView[]; grants: TokenGrantView[]; attempts: AttemptSummary[] }
export interface CheckoutResponse { checkoutUrl?: string; paymentId?: string; user?: SessionUserView }

// ---- Cases ----
export interface Attribution { id: string; name: string; credentials: string; designation: Designation | null; founding: boolean }
export interface ReportSectionInfo { key: ReportDomain; letter: string; title: string; prompt: string; placeholder: string; limit: number }
export interface RegionInfo { region: string; category: string; toolkitId: string; sections: ReportSectionInfo[] }
export interface StudentCase {
  /** The six sections with this region's headings, in order. */
  reportSections?: ReportSectionInfo[];
  id: string;
  code: string;
  title: string;
  subtitle: string;
  region: BodyRegion;
  modality?: "X-Ray";
  examination: string;
  difficulty: Difficulty;
  caseType?: CaseType;
  views: CaseView[];
  access: CaseAccess;
  modes: ReportMode[];
  examMinutes: number;
  averageCompletionMinutes: number;
  targetProfessions: Profession[];
  presentingQuestion: string;
  reportingTask: string;
  learningObjectives: string[];
  patient: { age: number; gender: "Male" | "Female"; clinicalHistory: string; indication: string; referrer: string };
  relatedArticles: string[];
  featured: boolean;
  coachHints?: Record<ReportDomain, string[]>;
  contributorId?: string | null;
  reviewerId?: string | null;
  contributor: Attribution | null;
  reviewer: Attribution | null;
  locked: boolean;
}
export interface GoldStandard { sections: Record<ReportDomain, string>; author: string }

// ---- Practice ----
export interface DraftView { id: string; caseId: string; mode: "coach"; sections: ReportSections; createdAt: string; updatedAt: string }
export interface ReportView {
  id: string;
  caseId: string;
  caseCode: string;
  caseTitle: string;
  region: BodyRegion;
  mode: ReportMode;
  sections?: ReportSections;
  text?: string | null;
  impression?: string | null;
  attemptId?: string | null;
  startedAt?: string | null;
  submittedAt: string;
  timedOut?: boolean;
  feedback: FeedbackResult;
  goldStandard?: GoldStandard;
}
export interface AttemptView {
  id: string;
  caseId: string;
  status: "active" | "submitted";
  startedAt: string;
  durationSeconds: number;
  text: string;
  impression: string;
  reportId: string | null;
  submittedAt: string | null;
  timedOut: boolean;
}
export interface AttemptListItem extends AttemptView { caseCode: string; secondsLeft: number }
export interface AttemptResponse { attempt: AttemptView; secondsLeft: number; serverNow: string; examiner?: ExaminerBalance }
export interface StartAttemptResponse extends AttemptResponse { charged: boolean }
export interface SubmitAttemptResponse { report: ReportView; attempt: AttemptView }

// ---- Coach ----
export type CoachKind = "question" | "hint" | "explain" | "resource" | "terminology" | "check" | "refusal" | "answer" | "done";
export interface CoachRequest {
  caseId: string;
  domain: ReportDomain;
  kind: "stage" | "terminology" | "check" | "reply";
  stage?: number;
  question?: string;
  sectionText?: string;
}
export interface CoachMessageView {
  id: string;
  role: "coach";
  domain: ReportDomain;
  kind: CoachKind;
  source: "ai" | "guide";
  title?: string;
  text: string;
  bullets?: string[];
  links?: Array<{ label: string; href: string }>;
}

// ---- Learning / referrals ----
export interface LearningEventView { kind: "article" | "glossary" | "toolkit"; ref: string; label: string; at: string }
export interface LearningStateResponse { savedArticles: string[]; savedGlossary: string[]; activity: LearningEventView[] }
export interface ReferralView { id: string; name: string; email: string; status: "invited" | "joined"; plan?: PlanId; createdAt: string; joinedAt?: string }
export interface ReferralsResponse { code: string; rewards: { referrer: number; newStudent: number }; tokensEarned: number; referrals: ReferralView[] }

export type { UserSettings, KnowledgeArticle, GlossaryTerm, ToolkitResource };
export interface Testimonial { id: string; quote: string; name: string; course: string; rating: number; status?: PublishStatus }

// ---- Admin ----
export interface AdminDashboardResponse {
  cases: { total: number; published: number };
  articles: { total: number; published: number };
  glossary: { total: number; published: number };
  toolkit: { total: number; published: number };
  testimonials: { total: number; published: number; pending: number };
  members: { total: number; suspended: number; students: number; admins: number };
  faculty: { total: number; active: number };
  revenue: { totalAud: number; last30DaysAud: number; paidPayments: number };
}
export interface MemberView {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  accountType?: "student" | "educator" | "professional";
  plan: PlanId;
  status: "active" | "suspended";
  superAdmin: boolean;
  joinedAt: string;
  lastActiveAt?: string;
  canSignIn: boolean;
}
export interface FacultyView {
  id: string;
  name: string;
  email: string | null;
  credentials: string;
  designation: Designation | null;
  founding: boolean;
  active: boolean;
  caseCount: number;
  createdAt: string;
}
export interface CreditedCase { id: string; code: string; title: string; as: "contributor" | "reviewer"; status: PublishStatus }
export interface UploadResponse { url: string; width?: number; height?: number; bytes: number; type: string }
export type UploadPurpose = "case-view" | "article-image" | "toolkit-thumbnail" | "toolkit-pdf" | "video";
export interface PlanConfig { name: string; priceAud: number; durationDays: number | null; examinerAttempts: number; summary: string; features: string[] }
export interface ProductConfig { name: string; priceAud: number; tokens: number; description?: string }
export interface PricingConfig { updatedAt?: string; plans: Record<PlanId, PlanConfig>; products: Record<ProductId, ProductConfig> }
export interface ImportRow { row: number; kbId: string; title: string; region?: string; knowledgeType?: string; status: "new" | "update" | "unchanged" | "error"; changes: Array<{ field: string; from: string; to: string }>; error?: string }
export interface ImportPreview { id: string; fileName: string; columns: string[]; counts: { rows: number; new: number; update: number; unchanged: number; error: number }; rows: ImportRow[] }
export interface ImportResult { added: string[]; updated: number; skipped: number; appliedAt: string }
export interface LastImport { at: string; file: string; added: number; updated: number; skipped: number }

/** GET /me/progress (R4): the server's own summary of the member's submitted reports. */
export interface ProgressResponse {
  timeline: Array<{ mode: "coach" | "exam"; date: string; score: number }>;
  domains: Array<{ key: string; title: string; average: number }>;
  strengths: Array<{ key: string; title: string; average: number }>;
  weaknesses: Array<{ key: string; title: string; average: number }>;
  regions: Array<{ region: string; average: number; count: number }>;
  totalReports: number;
  averageScore: number | null;
  bestScore: number | null;
  latestScore: number | null;
  trend: number | null;
  streakDays: number;
  casesCompleted: number;
  coachReports: number;
  examReports: number;
  examAverage: number | null;
  recommendedCaseId: string | null;
}

/** GET /admin/payments (admin view of a payment, with the purchasing member). */
export interface AdminPaymentView extends PaymentView {
  member: { id: string; name: string; email: string };
  tokens: number;
}
export interface GrantTokensResponse { grant: TokenGrantView; remaining: number }
