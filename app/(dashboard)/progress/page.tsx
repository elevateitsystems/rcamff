"use client";

import Link from "next/link";
import { useMemo } from "react";
import { BarChartIcon, CheckIcon, FileTextIcon, RocketIcon, TargetIcon, TrophyIcon } from "@/app/components/icons";
import { useSessionUser } from "@/app/components/SessionProvider";
import { domainArticles, formatDate, recommendNextCase, summariseProgress } from "@/lib/progress";
import { usePublished } from "@/lib/store/content";
import { useReports, useReportsQuery } from "@/lib/store/reports";
import { useLearning } from "@/lib/store/learning";
import { useEntitlements } from "@/lib/store/account";
import { caseLocked } from "@/lib/entitlements";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

function MetricCard({ icon: Icon, label, value, detail }: { icon: typeof FileTextIcon; label: string; value: string; detail: string }) {
  return (
    <article className="rounded-lg border border-border-subtle bg-surface p-5 shadow-xl sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-brand-400/20 bg-brand-400/10 text-brand-400"><Icon className="h-5 w-5" /></span>
        <p className="text-xs font-medium text-white/70">{label}</p>
      </div>
      <p className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{value}</p>
      <p className="mt-3 text-xs text-white/55">{detail}</p>
    </article>
  );
}

function ScoreChart({ points }: { points: Array<{ date: string; score: number; mode: "coach" | "exam" }> }) {
  const width = 820;
  const x = (index: number) => 55 + (index * 720) / Math.max(points.length - 1, 1);
  const y = (score: number) => 129 - (score / 100) * 111;
  const line = points.map((point, index) => `${index ? "L" : "M"}${x(index)} ${y(point.score)}`).join(" ");
  const labelEvery = Math.max(1, Math.ceil(points.length / 7));
  return (
    <svg viewBox={`0 0 ${width} 150`} role="img" aria-label={`Scores across ${points.length} reports`} className="h-44 w-full overflow-visible">
      {[100, 75, 50, 25].map((value) => <g key={value}><line x1="48" y1={y(value)} x2="790" y2={y(value)} stroke="rgba(255,255,255,.09)" /><text x="0" y={y(value) + 4} fill="rgba(255,255,255,.48)" fontSize="10">{value}%</text></g>)}
      {points.length > 1 && <path d={`${line} L${x(points.length - 1)} 132 L55 132 Z`} fill="rgba(46,181,161,.14)" />}
      {points.length > 1 && <path d={line} fill="none" stroke="var(--color-brand-400)" strokeWidth="2.5" />}
      {points.map((point, index) => <circle key={index} cx={x(index)} cy={y(point.score)} r="4.5" fill={point.mode === "exam" ? "#b57bff" : "#f6c32b"} stroke="#1c3040" strokeWidth="2"><title>{`${point.mode === "exam" ? "Examiner" : "Coach"} · ${point.score}%`}</title></circle>)}
      {points.map((point, index) => index % labelEvery === 0 || index === points.length - 1 ? <text key={`label-${index}`} x={x(index)} y="148" textAnchor="middle" fill="rgba(255,255,255,.45)" fontSize="10">{new Date(point.date).toLocaleDateString("en-AU", { day: "numeric", month: "short" })}</text> : null)}
    </svg>
  );
}

export default function ProgressPage() {
  const user = useSessionUser();
  const reportsQuery = useReportsQuery();
  const hydrated = !!reportsQuery.data;
  const reports = useReports(user.id);
  const cases = usePublished("cases");
  const articles = usePublished("articles");
  const learning = useLearning(user.id);
  const entitlements = useEntitlements(user);
  const progress = useMemo(() => summariseProgress(reports), [reports]);
  const nextCase = useMemo(() => recommendNextCase(cases, reports, { canOpen: (item) => !caseLocked(entitlements, item) }), [cases, reports, entitlements]);
  const weakRegions = progress.regions.filter((region) => region.average < 70).slice(0, 3);
  const practiseCases = useMemo(() => cases.filter((item) => weakRegions.some((region) => region.region === item.region) || !reports.some((report) => report.caseId === item.id)).slice(0, 4), [cases, reports, weakRegions]);

  if (!hydrated) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center text-white" aria-busy={!reportsQuery.error}>
        {reportsQuery.error ? <p role="alert" className="text-sm text-red-200">We couldn&apos;t load your progress. <button type="button" onClick={() => reportsQuery.refetch()} className="font-semibold underline">Try again</button></p> : <BrandLoader label="Loading your progress" />}
      </main>
    );
  }

  if (hydrated && progress.totalReports === 0) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 text-center text-white">
        <BarChartIcon className="h-10 w-10 text-brand-400" />
        <h1 className="mt-4 text-3xl font-bold">Progress Dashboard</h1>
        <p className="mt-3 text-sm leading-6 text-white/60">Your progress builds from every report you submit — scores, strengths and the areas to focus on next. Complete your first case to get started.</p>
        <Link href={nextCase ? `/cases/${nextCase.id}` : "/cases"} className="mt-6 rounded-md bg-brand-500 px-5 py-3 text-xs font-bold text-background">Start your first case</Link>
      </main>
    );
  }

  const bands = [[85, 100, "85–100%", "bg-brand-400"], [65, 84, "65–84%", "bg-emerald-500"], [50, 64, "50–64%", "bg-amber-400"], [0, 49, "0–49%", "bg-red-500"]] as const;

  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto w-full max-w-[1480px] space-y-5 px-3 py-6 sm:px-5 lg:px-6">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Progress Dashboard</h1>
            <p className="mt-2 text-sm text-white/55">Am I becoming a better reporter? Your development across every submitted report.</p>
          </div>
          {nextCase && <Link href={`/cases/${nextCase.id}`} className="flex w-fit items-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-xs font-bold text-background">Practise your next case →</Link>}
        </header>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard icon={FileTextIcon} label="Reports Written" value={String(progress.totalReports)} detail={`${progress.casesCompleted} different cases · ${progress.coachReports} Coach / ${progress.examReports} Examiner`} />
          <MetricCard icon={BarChartIcon} label="Average Score" value={progress.averageScore === null ? "–" : `${progress.averageScore}%`} detail={progress.trend === null ? "Trend appears after 4 reports" : `${progress.trend >= 0 ? "↗" : "↘"} ${Math.abs(progress.trend)}% on your last 3 reports`} />
          <MetricCard icon={TargetIcon} label="Examiner Average" value={progress.examAverage === null ? "–" : `${progress.examAverage}%`} detail={`${progress.examReports} timed attempt${progress.examReports === 1 ? "" : "s"} · streak ${progress.streakDays} day${progress.streakDays === 1 ? "" : "s"}`} />
          <MetricCard icon={TrophyIcon} label="Best Score" value={progress.bestScore === null ? "–" : `${progress.bestScore}%`} detail={progress.latestScore === null ? "" : `Latest: ${progress.latestScore}%`} />
        </section>

        <section className="rounded-lg border border-border-subtle bg-surface p-4 shadow-xl sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-base font-bold">Score Over Time</h2><p className="flex gap-4 text-[11px] text-white/60"><span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#f6c32b]" />Coach Mode</span><span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#b57bff]" />Examiner Mode</span></p></div>
          <div className="mt-3 min-w-0 overflow-x-auto"><div className="min-w-[650px]"><ScoreChart points={progress.timeline} /></div></div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="rounded-lg border border-border-subtle bg-surface p-5 shadow-xl">
            <h2 className="text-base font-bold">Performance by Report Section</h2>
            <p className="mt-1 text-xs text-white/55">Average across all your reports (AABCS + Clinical Impression).</p>
            <div className="mt-6 space-y-4">
              {progress.domains.map((domain) => (
                <div key={domain.key} className="grid grid-cols-[130px_1fr_42px] items-center gap-3 text-xs">
                  <span className="text-white/75">{domain.title}</span>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]"><div className={`h-full rounded-full ${domain.average >= 75 ? "bg-brand-400" : domain.average >= 55 ? "bg-amber-400" : "bg-red-500"}`} style={{ width: `${domain.average}%` }} /></div>
                  <strong className="text-right">{domain.average}%</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-lg border border-border-subtle bg-surface p-5 shadow-xl">
            <h2 className="text-base font-bold">Performance by Body Region</h2>
            <div className="mt-6 space-y-4">
              {progress.regions.map((region) => (
                <div key={region.region} className="grid grid-cols-[130px_1fr_42px] items-center gap-3 text-xs">
                  <span className="text-white/75">{region.region} <span className="text-white/40">({region.count})</span></span>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]"><div className={`h-full rounded-full ${region.average >= 75 ? "bg-brand-400" : region.average >= 55 ? "bg-amber-400" : "bg-red-500"}`} style={{ width: `${region.average}%` }} /></div>
                  <strong className="text-right">{region.average}%</strong>
                </div>
              ))}
            </div>
            <h3 className="mt-8 text-sm font-bold">Score distribution</h3>
            <div className="mt-3 space-y-2 text-xs">
              {bands.map(([min, max, label, color]) => {
                const count = progress.timeline.filter((point) => point.score >= min && point.score <= max).length;
                return <div key={label} className="grid grid-cols-[10px_80px_1fr_30px] items-center gap-2"><span className={`h-2.5 w-2.5 rounded-full ${color}`} /><span className="text-white/60">{label}</span><div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]"><div className={`h-full ${color}`} style={{ width: `${(count / progress.totalReports) * 100}%` }} /></div><strong className="text-right">{count}</strong></div>;
              })}
            </div>
          </article>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <article className="rounded-lg border border-border-subtle bg-surface p-5 shadow-xl"><h2 className="flex items-center gap-2 text-base font-bold"><CheckIcon className="h-5 w-5 text-brand-400" /> What you&apos;re doing well</h2>{progress.strengths.length ? <ul className="mt-5 space-y-3 text-xs text-white/70">{progress.strengths.map((domain) => <li key={domain.key} className="flex gap-2"><CheckIcon className="h-4 w-4 shrink-0 text-brand-400" />{domain.title} ({domain.average}%)</li>)}</ul> : <p className="mt-5 text-xs text-white/55">Strengths appear once a section averages 70% or more.</p>}</article>
          <article className="rounded-lg border border-border-subtle bg-surface p-5 shadow-xl"><h2 className="flex items-center gap-2 text-base font-bold"><TargetIcon className="h-5 w-5 text-orange-400" /> What you&apos;re struggling with</h2>{progress.weaknesses.length ? <ul className="mt-5 space-y-3 text-xs text-white/70">{progress.weaknesses.map((domain) => { const article = articles.find((item) => item.slug === domainArticles[domain.key]); return <li key={domain.key}><span className="flex gap-2"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange-400" />{domain.title} ({domain.average}%)</span>{article && <Link href={`/knowledge-base/${article.slug}`} className="ml-4 mt-1 inline-flex text-[11px] font-semibold text-brand-400">Learn: {article.cardTitle} →</Link>}</li>; })}</ul> : <p className="mt-5 text-xs text-white/55">No weak areas right now — keep practising to stay sharp.</p>}</article>
          <article className="rounded-lg border border-border-subtle bg-surface p-5 shadow-xl"><h2 className="flex items-center gap-2 text-base font-bold"><RocketIcon className="h-5 w-5 text-orange-400" /> What to practise next</h2>{nextCase ? <><p className="mt-5 text-sm font-semibold">{nextCase.title.split(":")[0]}</p><p className="mt-1 text-xs text-white/55">{nextCase.subtitle} · {nextCase.difficulty}</p><Link href={`/cases/${nextCase.id}`} className="mt-5 inline-flex rounded-md bg-brand-500 px-4 py-2.5 text-xs font-bold text-background">Open case</Link></> : <p className="mt-5 text-xs text-white/55">You&apos;ve completed every case — revisit your lowest score to improve it.</p>}</article>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <article className="rounded-lg border border-border-subtle bg-surface p-5 shadow-xl">
            <h2 className="text-base font-bold">Areas requiring practice</h2>
            <p className="mt-1 text-xs text-white/55">Body regions averaging below 70%, and cases you haven&apos;t tried yet.</p>
            {weakRegions.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{weakRegions.map((region) => <Link key={region.region} href={`/cases?region=${region.region.toLowerCase()}`} className="rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold text-amber-200">{region.region} · {region.average}%</Link>)}</div>}
            <ul className="mt-4 space-y-2">{practiseCases.map((item) => <li key={item.id}><Link href={`/cases/${item.id}`} className="flex items-center justify-between gap-3 rounded-md border border-border-subtle bg-background px-3 py-2.5 text-xs transition hover:border-brand-400"><span className="min-w-0"><span className="block truncate font-semibold">{item.title}</span><span className="text-[11px] text-white/50">{item.code} · {item.difficulty}{caseLocked(entitlements, item) ? " · needs a pass" : ""}</span></span><span className="text-brand-400">→</span></Link></li>)}</ul>
          </article>
          <article className="rounded-lg border border-border-subtle bg-surface p-5 shadow-xl">
            <h2 className="text-base font-bold">Learning history</h2>
            <p className="mt-1 text-xs text-white/55">Resources you&apos;ve opened recently.</p>
            {learning.activity.length ? <ul className="mt-4 space-y-2.5 text-xs">{learning.activity.slice(0, 6).map((event) => <li key={`${event.kind}-${event.ref}`} className="flex items-center justify-between gap-3"><Link href={event.kind === "article" ? `/knowledge-base/${event.ref}` : event.kind === "glossary" ? `/glossary/${event.ref}` : "/toolkit"} className="truncate font-semibold hover:text-brand-300">{event.label}</Link><span className="shrink-0 text-white/45">{event.kind === "article" ? "Knowledge Base" : event.kind === "glossary" ? "Glossary" : "Toolkit"} · {formatDate(event.at)}</span></li>)}</ul> : <p className="mt-4 text-xs text-white/55">Open Knowledge Base articles, Glossary entries or Toolkit checklists and they&apos;ll appear here.</p>}
          </article>
          <article className="rounded-lg border border-border-subtle bg-surface p-5 shadow-xl">
            <h2 className="text-base font-bold">Recommended resources</h2>
            <p className="mt-1 text-xs text-white/55">Matched to your weakest reporting domains.</p>
            <ul className="mt-4 space-y-2">{[...new Set([...progress.weaknesses.map((domain) => domainArticles[domain.key]), "clear-impression"])].map((slug) => articles.find((article) => article.slug === slug)).filter((article): article is NonNullable<typeof article> => Boolean(article)).slice(0, 4).map((article) => <li key={article.slug}><Link href={`/knowledge-base/${article.slug}`} className="flex items-center justify-between gap-3 rounded-md border border-border-subtle bg-background px-3 py-2.5 text-xs transition hover:border-brand-400"><span>{article.title}</span><span className="text-white/45">{article.readTime}</span></Link></li>)}</ul>
          </article>
        </section>

        <section className="overflow-hidden rounded-lg border border-border-subtle bg-surface shadow-xl">
          <div className="flex items-center justify-between p-5"><h2 className="text-base font-bold">Recent Reports</h2><Link href="/my-reports" className="text-xs font-semibold text-brand-400">View all reports</Link></div>
          <ul className="divide-y divide-border-subtle border-t border-border-subtle">
            {reports.slice(0, 5).map((report) => (
              <li key={report.id} className="flex items-center justify-between gap-4 px-5 py-3 text-xs"><span className="min-w-0"><span className="block truncate font-semibold">{report.caseCode} · {report.caseTitle}{report.sample && <span className="ml-2 rounded-full border border-border-subtle px-1.5 py-0.5 text-[10px] text-white/55">Sample</span>}</span><span className="text-white/50">{report.mode === "coach" ? "Coach Mode" : "Examiner Mode"} · {formatDate(report.submittedAt)}</span></span><span className="flex items-center gap-4"><span className="font-bold text-brand-400">{report.feedback.score}%</span><Link href={`/workspace/${report.caseId}/feedback?report=${report.id}`} className="font-semibold text-brand-400">Review</Link></span></li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
