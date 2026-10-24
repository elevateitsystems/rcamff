"use client";

import { useMemo } from "react";
import type { FeedbackResult, ReportMode, ReportSections } from "@/lib/feedback/engine";
import type { BodyRegion } from "@/lib/demo-data";
import { sampleDrafts, sampleReports } from "@/lib/seed";
import { createId, readValue, useStoredValue, writeValue } from "./local";

/** A submitted, marked report. Immutable once saved — a new attempt is always a new record. */
export interface ReportRecord {
  id: string;
  caseId: string;
  caseCode: string;
  caseTitle: string;
  region: BodyRegion;
  mode: ReportMode;
  /** Coach Mode sections. */
  sections?: ReportSections;
  /** Examiner Mode REPORT field. */
  text?: string;
  /** Examiner Mode CLINICAL IMPRESSION field. */
  impression?: string;
  attemptId?: string;
  startedAt?: string;
  submittedAt: string;
  timedOut?: boolean;
  feedback: FeedbackResult;
  sample?: boolean;
}

/** An unsubmitted Coach Mode report. Editable, resumable and deletable. */
export interface DraftRecord {
  id: string;
  caseId: string;
  mode: "coach";
  sections: ReportSections;
  createdAt: string;
  updatedAt: string;
  sample?: boolean;
}

export const userPrefix = (userId: string) => `wxr:v2:${userId}:`;
const reportsKey = (userId: string) => `${userPrefix(userId)}reports`;
const draftsKey = (userId: string) => `${userPrefix(userId)}drafts`;

/** Submitted reports, newest first. Demo accounts start with clearly-labelled sample history. */
export function useReports(userId: string) {
  return useStoredValue(reportsKey(userId), sampleReports(userId));
}

export function useReport(userId: string, reportId: string | null) {
  const reports = useReports(userId);
  return useMemo(() => (reportId ? reports.find((report) => report.id === reportId) : undefined), [reports, reportId]);
}

export function readReports(userId: string) {
  return readValue(reportsKey(userId), sampleReports(userId));
}

export function saveReport(userId: string, report: Omit<ReportRecord, "id" | "submittedAt">) {
  const record: ReportRecord = { ...report, id: createId("rpt"), submittedAt: new Date().toISOString() };
  writeValue(reportsKey(userId), [record, ...readReports(userId)]);
  return record;
}

export function deleteReport(userId: string, reportId: string) {
  writeValue(reportsKey(userId), readReports(userId).filter((report) => report.id !== reportId));
}

export function useDrafts(userId: string) {
  return useStoredValue(draftsKey(userId), sampleDrafts(userId));
}

export function readDrafts(userId: string) {
  return readValue(draftsKey(userId), sampleDrafts(userId));
}

export function readDraft(userId: string, draftId: string) {
  return readDrafts(userId).find((draft) => draft.id === draftId) ?? null;
}

/** Most recently edited draft for a case, if any. */
export function latestDraftFor(drafts: DraftRecord[], caseId: string) {
  return [...drafts].filter((draft) => draft.caseId === caseId).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0] ?? null;
}

/** Creates or updates a draft and returns its id. */
export function saveDraft(userId: string, draft: { id?: string | null; caseId: string; sections: ReportSections }) {
  const drafts = readDrafts(userId);
  const now = new Date().toISOString();
  const existing = draft.id ? drafts.find((item) => item.id === draft.id) : undefined;
  if (existing) {
    writeValue(draftsKey(userId), drafts.map((item) => (item.id === existing.id ? { ...item, sections: draft.sections, updatedAt: now, sample: false } : item)));
    return existing.id;
  }
  const record: DraftRecord = { id: draft.id ?? createId("drf"), caseId: draft.caseId, mode: "coach", sections: draft.sections, createdAt: now, updatedAt: now };
  writeValue(draftsKey(userId), [record, ...drafts]);
  return record.id;
}

export function deleteDraft(userId: string, draftId: string) {
  writeValue(draftsKey(userId), readDrafts(userId).filter((draft) => draft.id !== draftId));
}
