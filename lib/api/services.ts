"use client";

import type { CaseItem } from "@/lib/demo-data";
import type { ReportDomain, ReportSections } from "@/lib/feedback/engine";
import type { Designation } from "@/lib/faculty";
import type { PlanId, ProductId } from "@/lib/plans";
import type { UserSettings } from "@/lib/store/settings";
import { api, newIdempotencyKey } from "./client";
import type {
  AdminDashboardResponse, AttemptListItem, AttemptResponse, AuthTokensResponse, BillingResponse, CheckoutResponse, CoachMessageView, CoachRequest,
  AdminPaymentView, CreditedCase, DraftView, EntitlementsResponse, FacultyView, GlossaryTerm, GoldStandard, ImportPreview, ImportResult, KnowledgeArticle, LastImport,
  GrantTokensResponse, LearningStateResponse, MemberView, OkResponse, PricingConfig, PricingResponse, PublishStatus, ReferralView, ReferralsResponse, RegisterRequest,
  ProgressResponse, ReportView, StartAttemptResponse, StudentCase, RegionInfo, SubmitAttemptResponse, Testimonial, ToolkitResource, UpdateProfileRequest, UploadPurpose, UploadResponse, UserResponse,
} from "./types";

const enc = encodeURIComponent;

// ---- Auth (A1–A8) ----
export const authApi = {
  register: (body: RegisterRequest) => api.post<UserResponse>("/auth/register", body, { auth: false }),
  login: (email: string, password: string) => api.post<AuthTokensResponse>("/auth/login", { email, password }, { auth: false }),
  logout: (refreshToken?: string) => api.post<void>("/auth/logout", refreshToken ? { refreshToken } : {}),
  me: () => api.get<UserResponse>("/auth/me"),
  forgotPassword: (email: string) => api.post<OkResponse>("/auth/forgot-password", { email }, { auth: false }),
  resetPassword: (token: string, password: string) => api.post<OkResponse>("/auth/reset-password", { token, password }, { auth: false }),
  changePassword: (currentPassword: string, newPassword: string) => api.post<OkResponse>("/auth/change-password", { currentPassword, newPassword }),
};

// ---- Current user (U1–U6) ----
export const meApi = {
  updateProfile: (changes: UpdateProfileRequest) => api.patch<UserResponse>("/me", changes),
  settings: () => api.get<UserSettings>("/me/settings"),
  saveSettings: (settings: UserSettings) => api.put<UserSettings>("/me/settings", settings),
  learning: () => api.get<LearningStateResponse>("/me/learning"),
  save: (kind: "article" | "glossary", ref: string) => api.put<{ saved: boolean }>(`/me/saved/${kind}/${enc(ref)}`),
  unsave: (kind: "article" | "glossary", ref: string) => api.delete<{ saved: boolean }>(`/me/saved/${kind}/${enc(ref)}`),
  recordLearning: (event: { kind: "article" | "glossary" | "toolkit"; ref: string; label: string }) => api.post<void>("/me/learning-events", event),
};

// ---- Pricing & billing (P1–P5) ----
export const billingApi = {
  pricing: () => api.get<PricingResponse>("/pricing", { auth: false }),
  entitlements: () => api.get<EntitlementsResponse>("/me/entitlements"),
  billing: () => api.get<BillingResponse>("/me/billing"),
  checkoutPlan: (planId: PlanId) => api.post<CheckoutResponse>("/checkout/plan", { planId }),
  checkoutProduct: (productId: ProductId) => api.post<CheckoutResponse>("/checkout/product", { productId }),
};

// ---- Public content (C1–C4, K, G, T, S) ----
export const contentApi = {
  cases: () => api.get<{ cases: StudentCase[] }>("/cases").then((data) => data.cases),
  case: (id: string) => api.get<StudentCase>(`/cases/${enc(id)}`),
  regions: () => api.get<{ regions: RegionInfo[] }>("/regions", { auth: false }).then((data) => data.regions),
  goldStandard: (caseId: string) => api.get<GoldStandard>(`/cases/${enc(caseId)}/gold-standard`),
  articles: () => api.get<{ articles: KnowledgeArticle[] }>("/knowledge-base", { auth: false }).then((data) => data.articles),
  article: (slug: string) => api.get<KnowledgeArticle>(`/knowledge-base/${enc(slug)}`, { auth: false }),
  glossary: () => api.get<{ terms: GlossaryTerm[] }>("/glossary", { auth: false }).then((data) => data.terms),
  toolkit: () => api.get<{ resources: ToolkitResource[] }>("/toolkit", { auth: false }).then((data) => data.resources),
  testimonials: () => api.get<{ testimonials: Testimonial[] }>("/testimonials", { auth: false }).then((data) => data.testimonials),
  contactSupport: (message: { topic: string; name: string; email: string; message: string }) => api.post<OkResponse>("/support/messages", message, { auth: false }),
};

// ---- Practice: drafts, reports, Examiner attempts, coach (D, R, E, X1) ----
export const practiceApi = {
  drafts: () => api.get<{ drafts: DraftView[] }>("/me/drafts").then((data) => data.drafts),
  createDraft: (caseId: string, sections: ReportSections) => api.post<DraftView>("/me/drafts", { caseId, sections }),
  updateDraft: (id: string, sections: ReportSections) => api.patch<DraftView>(`/me/drafts/${enc(id)}`, { sections }),
  deleteDraft: (id: string) => api.delete<void>(`/me/drafts/${enc(id)}`),
  submitCoachReport: (body: { caseId: string; draftId?: string; sections: ReportSections }, idempotencyKey = newIdempotencyKey()) =>
    api.post<ReportView>("/me/reports/coach", body, { idempotencyKey }),
  reports: () => api.get<{ reports: ReportView[] }>("/me/reports").then((data) => data.reports),
  report: (id: string) => api.get<ReportView>(`/me/reports/${enc(id)}`),
  progress: () => api.get<ProgressResponse>("/me/progress"),
  startAttempt: (caseId: string) => api.post<StartAttemptResponse>("/me/exam-attempts", { caseId }),
  attempts: (status?: "active" | "submitted") => api.get<{ attempts: AttemptListItem[]; serverNow: string }>("/me/exam-attempts", { query: { status } }),
  attempt: (id: string) => api.get<AttemptResponse>(`/me/exam-attempts/${enc(id)}`),
  saveAttempt: (id: string, text: string, impression: string) => api.patch<AttemptResponse>(`/me/exam-attempts/${enc(id)}`, { text, impression }),
  submitAttempt: (id: string, body: { text: string; impression: string; timedOut: boolean }) => api.post<SubmitAttemptResponse>(`/me/exam-attempts/${enc(id)}/submit`, body),
  coach: (request: CoachRequest) => api.post<CoachMessageView>("/coach/respond", request),
};

// ---- Study Buddy (B1–B2) ----
export const referralApi = {
  overview: () => api.get<ReferralsResponse>("/me/referrals"),
  invite: (name: string, email: string) => api.post<ReferralView>("/me/referrals", { name, email }),
};

// ---- Admin ----
export type AdminCollection = "cases" | "articles" | "glossary" | "toolkit" | "testimonials";
const listKey: Record<AdminCollection, string> = { cases: "cases", articles: "articles", glossary: "terms", toolkit: "resources", testimonials: "testimonials" };

export const adminApi = {
  dashboard: () => api.get<AdminDashboardResponse>("/admin/dashboard"),
  list: <T>(collection: AdminCollection) => api.get<Record<string, T[]>>(`/admin/${collection}`).then((data) => data[listKey[collection]] ?? []),
  create: <T>(collection: AdminCollection, item: unknown) => api.post<T>(`/admin/${collection}`, item),
  replace: <T>(collection: AdminCollection, id: string, item: unknown) => api.put<T>(`/admin/${collection}/${enc(id)}`, item),
  setStatus: <T>(collection: AdminCollection, id: string, status: PublishStatus) => api.patch<T>(`/admin/${collection}/${enc(id)}/status`, { status }),
  remove: (collection: AdminCollection, id: string) => api.delete<void>(`/admin/${collection}/${enc(id)}`),
  upload: (file: File, purpose: UploadPurpose) => {
    const form = new FormData();
    form.append("purpose", purpose);
    form.append("file", file);
    return api.post<UploadResponse>("/admin/uploads", form);
  },
  analyseImport: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return api.post<ImportPreview>("/admin/knowledge-base/imports", form);
  },
  applyImport: (id: string, asDrafts: boolean) => api.post<ImportResult>(`/admin/knowledge-base/imports/${enc(id)}/apply`, { asDrafts }),
  latestImport: () => api.get<LastImport | undefined>("/admin/knowledge-base/imports/latest"),
  pricing: () => api.get<PricingConfig>("/admin/pricing"),
  savePricing: (config: PricingConfig) => api.put<PricingConfig>("/admin/pricing", config),
  restorePricing: () => api.post<PricingConfig>("/admin/pricing/restore-defaults"),
  members: () => api.get<{ members: MemberView[] }>("/admin/members").then((data) => data.members),
  createAdmin: (name: string, email: string) => api.post<MemberView>("/admin/members", { name, email }),
  resendSetupLink: (id: string) => api.post<OkResponse>(`/admin/members/${enc(id)}/setup-link`),
  setMemberStatus: (id: string, status: "active" | "suspended") => api.patch<MemberView>(`/admin/members/${enc(id)}/status`, { status }),
  faculty: (query?: { status?: "active" | "inactive"; designation?: Designation }) => api.get<{ faculty: FacultyView[] }>("/admin/faculty", { query }).then((data) => data.faculty),
  createFaculty: (body: { name: string; email?: string | null; credentials?: string; designation?: Designation | null; founding?: boolean }) => api.post<FacultyView>("/admin/faculty", body),
  updateFaculty: (id: string, body: { name?: string; email?: string | null; credentials?: string; designation?: Designation | null; founding?: boolean; active?: boolean }) => api.patch<FacultyView>(`/admin/faculty/${enc(id)}`, body),
  deleteFaculty: (id: string) => api.delete<void>(`/admin/faculty/${enc(id)}`),
  payments: (query?: { status?: AdminPaymentView["status"]; q?: string }) => api.get<{ payments: AdminPaymentView[] }>("/admin/payments", { query }).then((data) => data.payments),
  refundPayment: (id: string) => api.post<AdminPaymentView>(`/admin/payments/${enc(id)}/refund`),
  grantTokens: (memberId: string, amount: number, label: string) => api.post<GrantTokensResponse>(`/admin/members/${enc(memberId)}/tokens`, { amount, label }),
  facultyCredits: (id: string) => api.get<{ cases: CreditedCase[] }>(`/admin/faculty/${enc(id)}/credits`).then((data) => data.cases),
};

export type AdminCase = CaseItem & { status?: PublishStatus; createdAt?: string; updatedAt?: string };
export type { ReportDomain };
