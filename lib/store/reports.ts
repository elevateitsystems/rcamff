"use client";

import { useMemo } from "react";
import { useHasSession } from "@/lib/auth/store";
import { getQueryData, invalidate, setQueryData, useQuery } from "@/lib/api/query";
import { practiceApi } from "@/lib/api/services";
import type { DraftView, ReportView } from "@/lib/api/types";
import type { ReportSections } from "@/lib/feedback/engine";

// Submitted reports (marked on the server) and Coach Mode drafts, from the backend.
// Hooks keep a `userId` parameter for call-site compatibility; data always belongs to the session.

/** A submitted, marked report. Immutable once saved — a new attempt is always a new record. */
export type ReportRecord = ReportView;
/** An unsubmitted Coach Mode report. Editable, resumable and deletable. */
export type DraftRecord = DraftView;

export const REPORTS_KEY = "me/reports";
export const DRAFTS_KEY = "me/drafts";
const EMPTY_REPORTS: ReportRecord[] = [];
const EMPTY_DRAFTS: DraftRecord[] = [];

export function useReportsQuery() {
  const hasSession = useHasSession();
  return useQuery<ReportRecord[]>(hasSession ? REPORTS_KEY : null, practiceApi.reports);
}

/** Submitted reports, newest first. */
export function useReports(userId?: string) {
  void userId;
  return useReportsQuery().data ?? EMPTY_REPORTS;
}

/** One report with its Gold Standard (owner only). */
export function useReportQuery(reportId: string | null) {
  const hasSession = useHasSession();
  return useQuery<ReportRecord>(hasSession && reportId ? `me/report/${reportId}` : null, () => practiceApi.report(reportId!));
}

export function useReport(userId: string, reportId: string | null) {
  void userId;
  return useReportQuery(reportId).data;
}

/** Called after any submission so lists, progress and entitlements refresh. */
export function reportSubmitted(report: ReportRecord) {
  setQueryData<ReportRecord>(`me/report/${report.id}`, report);
  setQueryData<ReportRecord[]>(REPORTS_KEY, (current) => (current ? [report, ...current.filter((item) => item.id !== report.id)] : [report]));
  invalidate(REPORTS_KEY);
  invalidate(DRAFTS_KEY);
  invalidate("me/entitlements");
  invalidate("me/progress");
}

export function useDraftsQuery() {
  const hasSession = useHasSession();
  return useQuery<DraftRecord[]>(hasSession ? DRAFTS_KEY : null, practiceApi.drafts);
}

export function useDrafts(userId?: string) {
  void userId;
  return useDraftsQuery().data ?? EMPTY_DRAFTS;
}

/** Most recently edited draft for a case, if any. */
export function latestDraftFor(drafts: DraftRecord[], caseId: string) {
  return [...drafts].filter((draft) => draft.caseId === caseId).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0] ?? null;
}

export function useCaseDrafts(caseId: string) {
  const drafts = useDrafts();
  return useMemo(() => drafts.filter((draft) => draft.caseId === caseId), [caseId, drafts]);
}

function storeDraft(draft: DraftRecord) {
  setQueryData<DraftRecord[]>(DRAFTS_KEY, (current) => [draft, ...(current ?? []).filter((item) => item.id !== draft.id)]);
}

/** Creates (first autosave) or updates a draft and returns it. */
export async function saveDraft(draft: { id?: string | null; caseId: string; sections: ReportSections }) {
  const saved = draft.id ? await practiceApi.updateDraft(draft.id, draft.sections) : await practiceApi.createDraft(draft.caseId, draft.sections);
  storeDraft(saved);
  return saved;
}

export async function deleteDraft(draftId: string) {
  const previous = getQueryData<DraftRecord[]>(DRAFTS_KEY);
  setQueryData<DraftRecord[]>(DRAFTS_KEY, (current) => (current ?? []).filter((item) => item.id !== draftId));
  try {
    await practiceApi.deleteDraft(draftId);
  } catch (error) {
    if (previous) setQueryData(DRAFTS_KEY, previous);
    throw error;
  }
}
