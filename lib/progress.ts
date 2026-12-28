import { reportDomains, type ReportDomain } from "@/lib/feedback/engine";
import type { ReportRecord } from "@/lib/store/reports";

export { domainArticles } from "@/lib/feedback/engine";

// Learning analytics derived from submitted reports. Every dashboard, progress and profile
// figure comes from here so the numbers always agree with My Reports.

export interface DomainAverage {
  key: ReportDomain;
  title: string;
  average: number; // 0–100
}

export interface ProgressSummary {
  totalReports: number;
  averageScore: number | null;
  bestScore: number | null;
  latestScore: number | null;
  trend: number | null; // average of the last 3 reports minus the 3 before
  streakDays: number;
  casesCompleted: number;
  coachReports: number;
  examReports: number;
  examAverage: number | null;
  timeline: Array<{ date: string; score: number; mode: ReportRecord["mode"] }>;
  domains: DomainAverage[];
  strengths: DomainAverage[];
  weaknesses: DomainAverage[];
  regions: Array<{ region: string; average: number; count: number }>;
}

const dayKey = (iso: string) => iso.slice(0, 10);

function average(values: number[]) {
  return values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : null;
}

function streak(reports: ReportRecord[]) {
  const days = new Set(reports.map((report) => dayKey(report.submittedAt)));
  const cursor = new Date();
  // A streak is still alive if the last practice was yesterday.
  if (!days.has(dayKey(cursor.toISOString()))) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (days.has(dayKey(cursor.toISOString()))) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

export function summariseProgress(reports: ReportRecord[]): ProgressSummary {
  const ordered = [...reports].sort((a, b) => a.submittedAt.localeCompare(b.submittedAt));
  const scores = ordered.map((report) => report.feedback.score);
  const recent = average(scores.slice(-3));
  const previous = average(scores.slice(-6, -3));

  const domains: DomainAverage[] = reportDomains.map((domain) => ({
    key: domain.key,
    title: domain.title,
    average: average(ordered.map((report) => report.feedback.domains.find((item) => item.key === domain.key)?.percent ?? 0)) ?? 0,
  }));
  const ranked = [...domains].sort((a, b) => b.average - a.average);

  const byRegion = new Map<string, number[]>();
  ordered.forEach((report) => byRegion.set(report.region, [...(byRegion.get(report.region) ?? []), report.feedback.score]));

  return {
    totalReports: ordered.length,
    averageScore: average(scores),
    bestScore: scores.length ? Math.max(...scores) : null,
    latestScore: scores.length ? scores[scores.length - 1] : null,
    trend: recent !== null && previous !== null ? recent - previous : null,
    streakDays: streak(ordered),
    casesCompleted: new Set(ordered.map((report) => report.caseId)).size,
    coachReports: ordered.filter((report) => report.mode === "coach").length,
    examReports: ordered.filter((report) => report.mode === "exam").length,
    examAverage: average(ordered.filter((report) => report.mode === "exam").map((report) => report.feedback.score)),
    timeline: ordered.map((report) => ({ date: report.submittedAt, score: report.feedback.score, mode: report.mode })),
    domains,
    strengths: ordered.length ? ranked.filter((domain) => domain.average >= 70).slice(0, 3) : [],
    weaknesses: ordered.length ? [...ranked].reverse().filter((domain) => domain.average < 75).slice(0, 3) : [],
    regions: [...byRegion.entries()].map(([region, values]) => ({ region, average: average(values) ?? 0, count: values.length })).sort((a, b) => a.average - b.average),
  };
}

/**
 * The case to practise next: an unattempted case in the weakest region, else any unattempted case,
 * else the lowest-scoring case. Cases the student can open are preferred.
 */
export function recommendNextCase<T extends { id: string; region: string }>(cases: T[], reports: ReportRecord[], options: { excludeId?: string; canOpen?: (item: T) => boolean } = {}): T | undefined {
  const all = cases.filter((item) => item.id !== options.excludeId);
  const openable = options.canOpen ? all.filter(options.canOpen) : all;
  const pool = openable.length ? openable : all;
  if (!pool.length) return undefined;
  const attempted = new Set(reports.map((report) => report.caseId));
  const weakestRegion = summariseProgress(reports).regions[0]?.region;
  return (
    pool.find((item) => !attempted.has(item.id) && item.region === weakestRegion) ??
    pool.find((item) => !attempted.has(item.id)) ??
    [...pool].sort((a, b) => bestScoreFor(reports, a.id) - bestScoreFor(reports, b.id))[0]
  );
}

/**
 * The next case to show: the one the server recommends (GET /me/progress) when the student can open it,
 * otherwise the local fallback above.
 */
export function chooseNextCase<T extends { id: string; region: string }>(cases: T[], reports: ReportRecord[], recommendedId: string | null | undefined, options: { excludeId?: string; canOpen?: (item: T) => boolean } = {}): T | undefined {
  const recommended = recommendedId ? cases.find((item) => item.id === recommendedId) : undefined;
  if (recommended && recommended.id !== options.excludeId && (!options.canOpen || options.canOpen(recommended))) return recommended;
  return recommendNextCase(cases, reports, options);
}

export function bestScoreFor(reports: ReportRecord[], caseId: string) {
  const scores = reports.filter((report) => report.caseId === caseId).map((report) => report.feedback.score);
  return scores.length ? Math.max(...scores) : -1;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
}

export function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-AU", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
}

export function scoreTone(score: number) {
  if (score >= 75) return "text-brand-300 border-brand-400/50 bg-brand-500/10";
  if (score >= 50) return "text-amber-300 border-amber-400/50 bg-amber-500/10";
  return "text-red-300 border-red-400/50 bg-red-500/10";
}
