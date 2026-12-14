"use client";

import { useMemo } from "react";
import { useQuery } from "@/lib/api/query";
import { practiceApi } from "@/lib/api/services";
import type { ProgressResponse } from "@/lib/api/types";
import { useHasSession } from "@/lib/auth/store";
import { summariseProgress, type DomainAverage, type ProgressSummary } from "@/lib/progress";
import type { ReportRecord } from "./reports";

const asDomains = (items: ProgressResponse["domains"]) => items as DomainAverage[];

function fromServer(data: ProgressResponse): ProgressSummary {
  return { ...data, domains: asDomains(data.domains), strengths: asDomains(data.strengths), weaknesses: asDomains(data.weaknesses) };
}

/**
 * Progress figures from GET /me/progress. Until that responds (or if it fails) the same figures are derived
 * from the member's own submitted reports, so the page never shows made-up numbers or flashes empty.
 */
export function useProgress(reports: ReportRecord[]) {
  const hasSession = useHasSession();
  const query = useQuery<ProgressResponse>(hasSession ? "me/progress" : null, () => practiceApi.progress());
  const local = useMemo(() => summariseProgress(reports), [reports]);
  const progress = useMemo(() => (query.data ? fromServer(query.data) : local), [query.data, local]);
  return { progress, recommendedCaseId: query.data?.recommendedCaseId ?? null };
}
