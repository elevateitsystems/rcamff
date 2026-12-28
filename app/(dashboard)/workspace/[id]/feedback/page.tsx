"use client";

import Link from "next/link";
import { use, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Award, BookOpen, Check, CheckCircle2, ChevronDown, ClipboardList, FileCheck2, FilePlus2, FlaskConical, Lightbulb, Lock, Printer, Sparkles, Target, X } from "lucide-react";
import { caseTypeLabel } from "@/lib/demo-data";
import { caseLocked } from "@/lib/entitlements";
import { reportDomains, type DomainResult } from "@/lib/feedback/engine";
import { chooseNextCase, formatDateTime } from "@/lib/progress";
import { useProgress } from "@/lib/store/progress";
import { useEntitlements } from "@/lib/store/account";
import { useSections } from "@/lib/store/regions";
import { usePublished, usePublishedCaseQuery } from "@/lib/store/content";
import { useReportQuery, useReports, type ReportRecord } from "@/lib/store/reports";
import { errorMessage, isApiError } from "@/lib/api/errors";
import { useSessionUser } from "@/app/components/SessionProvider";
import { Chip, EmptyState, Panel, ScoreRing, buttonStyles } from "@/app/components/ui/Primitives";
import { CaseAttributionCard } from "@/app/components/ui/Attribution";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

const tabs = [
  { id: "feedback", label: "AI Feedback" },
  { id: "marking", label: "Marking Breakdown" },
  { id: "model", label: "Model / Gold Standard" },
  { id: "report", label: "Your Report" },
] as const;
type TabId = (typeof tabs)[number]["id"];

const barTone = (percent: number) => (percent >= 70 ? "bg-brand-400" : percent >= 50 ? "bg-amber-400" : "bg-red-400");
const ratingTone = (domain: DomainResult) => (domain.percent >= 70 ? "brand" : domain.rating === "Not addressed" ? "locked" : "warn") as "brand" | "locked" | "warn";

function CriterionCard({ domain, open, onToggle, articleTitle }: { domain: DomainResult; open: boolean; onToggle: () => void; articleTitle?: string }) {
  const meta = reportDomains.find((item) => item.key === domain.key);
  return (
    <Panel className="overflow-hidden">
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center gap-4 p-4 text-left transition hover:bg-white/[0.02] sm:p-5">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-brand-400/30 bg-brand-400/10 text-sm font-bold text-brand-400">{meta?.letter}</span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2"><span className="text-sm font-bold text-white">{domain.title}</span><Chip tone={ratingTone(domain)}>{domain.rating}</Chip></span>
          <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white/[0.07]"><span className={`block h-full rounded-full ${barTone(domain.percent)}`} style={{ width: `${domain.percent}%` }} /></span>
        </span>
        <span className="shrink-0 text-right"><span className="block text-base font-bold text-white">{domain.score}<span className="text-xs text-white/50"> / {domain.max}</span></span></span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-white/50 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="grid gap-4 border-t border-border-subtle p-4 text-xs leading-5 sm:p-5 md:grid-cols-2">
          <p className="md:col-span-2 text-white/75">{domain.comment}</p>
          <div>
            <h4 className="flex items-center gap-1.5 font-bold text-brand-300"><Check className="h-4 w-4" /> What you did well</h4>
            {domain.didWell.length ? <ul className="mt-2 space-y-1.5 text-white/75">{domain.didWell.map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400" />{item}</li>)}</ul> : <p className="mt-2 text-white/50">Nothing credited in this section yet.</p>}
          </div>
          <div>
            <h4 className="flex items-center gap-1.5 font-bold text-amber-300"><Target className="h-4 w-4" /> Missing findings or weaknesses</h4>
            {domain.improve.length ? <ul className="mt-2 space-y-1.5 text-white/75">{domain.improve.map((item) => <li key={item} className="flex gap-2"><X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />{item}</li>)}</ul> : <p className="mt-2 text-white/50">No gaps identified in this section.</p>}
          </div>
          {!!domain.checklist?.length && (
            <details className="md:col-span-2 rounded-lg border border-border-subtle bg-background p-3">
              <summary className="cursor-pointer font-bold text-white">Reporting checklist for this section</summary>
              <p className="mt-1 text-white/55">A general guide. It is not part of your score.</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-white/75">{domain.checklist.map((item) => <li key={item}>{item}</li>)}</ul>
            </details>
          )}
          <div className="rounded-lg border border-border-subtle bg-background p-3"><h4 className="flex items-center gap-1.5 font-bold text-white"><Lightbulb className="h-4 w-4 text-amber-300" /> Suggestion</h4><p className="mt-1 text-white/70">{domain.suggestion}</p></div>
          <div className="rounded-lg border border-border-subtle bg-background p-3"><h4 className="flex items-center gap-1.5 font-bold text-white"><ArrowRight className="h-4 w-4 text-brand-400" /> Next step</h4><p className="mt-1 text-white/70">{domain.nextStep}</p>{articleTitle && <Link href={`/knowledge-base/${domain.article}`} className="mt-2 inline-flex items-center gap-1 font-semibold text-brand-400 hover:text-brand-300"><BookOpen className="h-3.5 w-3.5" /> Read: {articleTitle}</Link>}</div>
        </div>
      )}
    </Panel>
  );
}

function SubmittedReport({ report }: { report: ReportRecord }) {
  return (
    <Panel className="p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-base font-bold">Your submitted report</h2><Chip><Lock className="h-3 w-3" /> Read-only</Chip></div>
      <p className="mt-1 text-xs text-white/55">Submitted {formatDateTime(report.submittedAt)}{report.timedOut ? " · submitted at the time limit" : ""}. Submitted reports can&apos;t be edited — start a new attempt to try again.</p>
      {report.mode === "coach" ? (
        <dl className="mt-5 space-y-4 text-sm leading-6">{report.feedback.domains.map((domain) => <div key={domain.key} className="rounded-lg border border-border-subtle bg-background p-4"><dt className="text-[11px] font-bold uppercase tracking-wider text-white/50">{domain.title}</dt><dd className="mt-1 whitespace-pre-wrap text-white/85">{report.sections?.[domain.key]?.trim() || <span className="italic text-white/40">Not completed</span>}</dd></div>)}</dl>
      ) : (
        <div className="mt-5 space-y-4 text-sm leading-6">
          <div className="rounded-lg border border-border-subtle bg-background p-4"><p className="text-[11px] font-bold uppercase tracking-wider text-white/50">Report</p><p className="mt-1 whitespace-pre-wrap text-white/85">{report.text?.trim() || <span className="italic text-white/40">No report text submitted</span>}</p></div>
          <div className="rounded-lg border border-border-subtle bg-background p-4"><p className="text-[11px] font-bold uppercase tracking-wider text-white/50">Clinical impression</p><p className="mt-1 whitespace-pre-wrap text-white/85">{report.impression?.trim() || <span className="italic text-white/40">No impression submitted</span>}</p></div>
        </div>
      )}
    </Panel>
  );
}

export default function FeedbackPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ report?: string; tab?: string; submitted?: string }> }) {
  const { id } = use(params);
  const query = use(searchParams);
  const user = useSessionUser();
  const caseQuery = usePublishedCaseQuery(id);
  const reportQuery = useReportQuery(query.report ?? null);
  const caseData = caseQuery.data;
  const report = reportQuery.data;
  const sectionList = useSections(caseData);
  const hydrated = !caseQuery.loading && !reportQuery.loading;
  const loadFailed = [caseQuery.error, reportQuery.error].some((error) => error && !isApiError(error, "NOT_FOUND"));
  const reports = useReports(user.id);
  const { recommendedCaseId } = useProgress(reports);
  const cases = usePublished("cases");
  const articles = usePublished("articles");
  const entitlements = useEntitlements(user);
  const [tab, setTab] = useState<TabId>(tabs.some((item) => item.id === query.tab) ? (query.tab as TabId) : "feedback");
  const [openDomains, setOpenDomains] = useState<string[]>([]);

  const nextCase = useMemo(() => chooseNextCase(cases, reports, recommendedCaseId, { excludeId: id, canOpen: (item) => !caseLocked(entitlements, item) }), [cases, reports, recommendedCaseId, id, entitlements]);
  const titleFor = (slug: string) => articles.find((article) => article.slug === slug)?.title;
  const recommended = (report?.feedback.recommendedArticles ?? []).map((slug) => articles.find((article) => article.slug === slug)).filter((article): article is NonNullable<typeof article> => Boolean(article));

  if (!hydrated) return <BrandLoader label="Loading your feedback" />;
  if (loadFailed) {
    return (
      <main className="mx-auto max-w-lg px-4 py-20 text-white">
        <EmptyState icon={FileCheck2} title="Feedback unavailable" description={errorMessage(reportQuery.error ?? caseQuery.error, "We couldn't load this feedback. Please try again.")} action={<button type="button" onClick={() => { caseQuery.refetch(); reportQuery.refetch(); }} className={buttonStyles.primary}>Try again</button>} />
      </main>
    );
  }
  if (!report || !caseData || report.caseId !== caseData.id) {
    return (
      <main className="mx-auto max-w-lg px-4 py-20 text-white">
        <EmptyState icon={FileCheck2} title="Feedback not found" description="Feedback appears after you submit a report for this case. Your submitted reports are listed in My Reports." action={<div className="flex flex-wrap justify-center gap-2">{caseData && <Link href={`/cases/${caseData.id}`} className={buttonStyles.primary}>Open this case</Link>}<Link href="/my-reports" className={buttonStyles.secondary}>My Reports</Link></div>} />
      </main>
    );
  }

  const { feedback } = report;
  const isCoach = report.mode === "coach";
  const gold = report.goldStandard?.sections;
  const allOpen = openDomains.length === feedback.domains.length;
  // The backend limits the total when the main diagnosis was missed.
  const scoreLimited = feedback.score < feedback.domains.reduce((sum, domain) => sum + domain.score, 0);

  return (
    <main className="feedback-page mx-auto w-full max-w-[1480px] px-3 py-5 text-white sm:px-5 lg:px-6">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs">
        <Link href="/my-reports" className="inline-flex items-center gap-1.5 font-semibold text-brand-400 hover:text-brand-300"><ArrowLeft className="h-4 w-4" /> My Reports</Link>
        <span className="text-white/30">/</span><span className="text-white/60">{caseData.code} feedback</span>
      </nav>

      {query.submitted === "1" && <p role="status" className="mt-4 flex items-center gap-2 rounded-lg border border-brand-400/40 bg-brand-400/10 px-4 py-2.5 text-xs text-brand-100"><CheckCircle2 className="h-4 w-4 text-brand-300" /> Report submitted and marked. It is now saved, read-only, in My Reports.</p>}

      <Panel className="mt-4 p-5 sm:p-6">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-1.5"><Chip tone="brand">{caseData.code}</Chip><Chip tone={isCoach ? "coach" : "exam"}>{isCoach ? "Coach Mode" : "Examiner Mode"}</Chip><Chip>{caseData.difficulty}</Chip><Chip>{caseTypeLabel(caseData)}</Chip></div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{caseData.title}</h1>
            <p className="mt-1 text-xs text-white/50">Submitted {formatDateTime(report.submittedAt)} · {feedback.wordCount} words</p>
            <div className="mt-4 rounded-lg border border-border-subtle bg-background p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">{isCoach ? "Feedback summary" : "Examiner summary"}</p>
              <p className="mt-1 text-sm leading-6 text-white/85">{feedback.summary}</p>
            </div>
            <CaseAttributionCard caseItem={caseData} className="mt-3" />
          </div>
          <div className="flex items-center gap-5 lg:flex-col lg:items-center">
            <ScoreRing score={feedback.score} size={128} label={feedback.grade} />
            <div className="lg:text-center"><p className="text-sm font-bold">{feedback.gradeLabel}</p><p className="text-[11px] text-white/50">{scoreLimited ? "Limited because the main diagnosis was missed" : "Overall score · sum of six sections"}</p></div>
          </div>
        </div>
        <p className="mt-4 flex items-start gap-2 text-[11px] leading-5 text-sky-100/75"><FlaskConical className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" />Marked automatically against this case&apos;s rubric when you submitted. Use the feedback to guide your next attempt.</p>
      </Panel>

      <div className="mt-5 flex overflow-x-auto border-b border-border-subtle" role="tablist" aria-label="Feedback views">
        {tabs.map((item) => <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} onClick={() => setTab(item.id)} className={`shrink-0 border-b-2 px-4 py-3 text-xs font-semibold transition sm:px-5 ${tab === item.id ? "border-brand-400 text-brand-300" : "border-transparent text-white/60 hover:text-white"}`}>{item.label}</button>)}
      </div>

      <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-3" role="tabpanel">
          {tab === "feedback" && <>
            <div className="flex items-center justify-between gap-3"><p className="text-xs text-white/60">Expand a section to see what you did well, what was missing and what to do next.</p><button type="button" onClick={() => setOpenDomains(allOpen ? [] : feedback.domains.map((domain) => domain.key))} className={buttonStyles.ghost}>{allOpen ? "Collapse all" : "Expand all"}</button></div>
            {feedback.domains.map((domain) => <CriterionCard key={domain.key} domain={domain} open={openDomains.includes(domain.key)} articleTitle={titleFor(domain.article)} onToggle={() => setOpenDomains((current) => (current.includes(domain.key) ? current.filter((key) => key !== domain.key) : [...current, domain.key]))} />)}
            <Panel className="p-5">
              <h3 className="flex items-center gap-2 text-sm font-bold"><Sparkles className="h-4 w-4 text-brand-400" /> Terminology</h3>
              {feedback.termsUsed.length > 0 && <p className="mt-3 text-xs leading-5 text-white/70"><span className="font-semibold text-white">Used well:</span> {feedback.termsUsed.join(", ")}</p>}
              {feedback.termsMissed.length > 0 && <p className="mt-2 text-xs leading-5 text-white/70"><span className="font-semibold text-white">Worth learning:</span> {feedback.termsMissed.map((term, index) => <span key={term}>{index ? ", " : ""}<Link href={`/glossary?q=${encodeURIComponent(term)}`} className="text-brand-400 hover:underline">{term}</Link></span>)}</p>}
              {feedback.discouraged.length > 0 && <p className="mt-2 text-xs text-amber-300">Avoid vague language: {feedback.discouraged.join(", ")}</p>}
            </Panel>
            {feedback.whyItMatters && <Panel className="p-5"><h3 className="flex items-center gap-2 text-sm font-bold"><Lightbulb className="h-4 w-4 text-amber-300" /> Why it matters</h3><p className="mt-2 text-xs leading-5 text-white/70"><b className="text-white">{feedback.whyItMatters.missedFinding}</b> {feedback.whyItMatters.clinicalImpact}</p><p className="mt-2 text-xs leading-5 text-brand-300">Tip: {feedback.whyItMatters.remediationTip}</p></Panel>}
          </>}

          {tab === "marking" && (
            <Panel className="overflow-hidden">
              <div className="p-5"><h2 className="text-base font-bold">Marking breakdown</h2><p className="mt-1 text-xs text-white/55">Rubric points for each reporting domain. {scoreLimited ? "The total is limited because the main diagnosis was missed." : "The overall score is the total of these six sections."}</p></div>
              <table className="w-full text-left text-xs">
                <thead className="border-y border-border-subtle bg-background/50 text-[10px] uppercase tracking-wider text-white/50"><tr><th className="px-5 py-2.5 font-bold">Domain</th><th className="hidden px-3 py-2.5 font-bold sm:table-cell">Key findings credited</th><th className="px-3 py-2.5 font-bold">Rating</th><th className="px-5 py-2.5 text-right font-bold">Score</th></tr></thead>
                <tbody className="divide-y divide-border-subtle">
                  {feedback.domains.map((domain) => (
                    <tr key={domain.key}>
                      <td className="px-5 py-3"><p className="font-semibold text-white">{domain.title}</p><div className="mt-1.5 h-1.5 w-full max-w-[160px] overflow-hidden rounded-full bg-white/[0.07]"><div className={`h-full ${barTone(domain.percent)}`} style={{ width: `${domain.percent}%` }} /></div></td>
                      <td className="hidden px-3 py-3 text-white/65 sm:table-cell">{domain.covered.length} of {domain.covered.length + domain.missed.length}</td>
                      <td className="px-3 py-3"><Chip tone={ratingTone(domain)}>{domain.rating}</Chip></td>
                      <td className="px-5 py-3 text-right font-bold text-white">{domain.score} / {domain.max}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t border-border-subtle bg-background/50"><tr><td className="px-5 py-3 font-bold" colSpan={3}>Overall score · {feedback.gradeLabel}</td><td className="px-5 py-3 text-right text-base font-bold text-brand-300">{feedback.score} / 100</td></tr></tfoot>
              </table>
            </Panel>
          )}

          {tab === "model" && (
            <Panel className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="flex items-center gap-2 text-base font-bold"><Award className="h-5 w-5 text-brand-400" /> Model / Gold Standard report</h2><Chip>Educational reference</Chip></div>
              <p className="mt-1 text-xs text-white/55">An educational reference for comparison — sample content pending clinical review. Compare it with your own report and note what you would change.</p>
              <dl className="mt-5 space-y-3 text-sm leading-6">{sectionList.map((domain) => <div key={domain.key} className={`rounded-lg border p-4 ${domain.key === "impression" ? "border-brand-400/50 bg-brand-400/[0.06]" : "border-border-subtle bg-background"}`}><dt className="text-[11px] font-bold uppercase tracking-wider text-white/50">{domain.title}</dt><dd className="mt-1 text-white/85">{gold?.[domain.key] || <span className="italic text-white/40">Not available</span>}</dd></div>)}</dl>
              <p className="mt-4 text-[11px] text-white/45">{report.goldStandard?.author}</p>
              <Link href={`/workspace/${caseData.id}/gold-standard?report=${report.id}`} className={`${buttonStyles.secondary} mt-4`}>Compare side by side <ArrowRight className="h-4 w-4" /></Link>
            </Panel>
          )}

          {tab === "report" && <SubmittedReport report={report} />}
        </div>

        <aside className="space-y-3">
          <Panel className="overflow-hidden">
            <div className="p-5"><h2 className="text-sm font-bold">Overall score</h2><p className="mt-3 text-4xl font-bold text-brand-300">{feedback.score}%</p><p className="mt-1 text-xs text-white/55">{feedback.grade} · {feedback.gradeLabel}</p></div>
            <div className="border-t border-border-subtle p-5"><h3 className="flex items-center gap-2 text-xs font-bold"><Check className="h-4 w-4 text-brand-400" /> Strengths</h3>{feedback.strengths.length ? <ul className="mt-3 space-y-2 text-xs text-white/70">{feedback.strengths.map((item) => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400" />{item}</li>)}</ul> : <p className="mt-2 text-xs text-white/50">Strengths appear as your reports develop.</p>}</div>
            <div className="border-t border-border-subtle p-5"><h3 className="flex items-center gap-2 text-xs font-bold"><Target className="h-4 w-4 text-amber-300" /> Areas to improve</h3>{feedback.improvements.length ? <ul className="mt-3 space-y-2 text-xs text-white/70">{feedback.improvements.map((item) => <li key={item} className="flex gap-2"><span className="text-amber-300">•</span>{item}</li>)}</ul> : <p className="mt-2 text-xs text-white/50">No major gaps in this report.</p>}</div>
          </Panel>
          {recommended.length > 0 && <Panel className="p-5"><h2 className="flex items-center gap-2 text-xs font-bold"><BookOpen className="h-4 w-4 text-brand-400" /> Recommended Knowledge Base reading</h2><ul className="mt-3 space-y-2">{recommended.map((article) => <li key={article.slug}><Link href={`/knowledge-base/${article.slug}`} className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-background px-3 py-2.5 text-xs transition hover:border-brand-400"><span>{article.title}</span><ArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-400" /></Link></li>)}</ul></Panel>}
          <Panel className="p-5">
            <h2 className="text-xs font-bold">What next?</h2>
            <div className="mt-3 grid gap-2">
              {nextCase && <Link href={`/cases/${nextCase.id}`} className="rounded-lg border border-border-subtle bg-background p-3 transition hover:border-brand-400"><p className="flex items-center gap-2 text-xs font-semibold"><ClipboardList className="h-4 w-4 text-brand-400" /> Suggested next case</p><p className="mt-1 text-[11px] text-white/55">{nextCase.code} · {nextCase.title}</p></Link>}
              <Link href={`/cases/${caseData.id}`} className="rounded-lg border border-border-subtle bg-background p-3 transition hover:border-brand-400"><p className="flex items-center gap-2 text-xs font-semibold"><FilePlus2 className="h-4 w-4 text-brand-400" /> Open this case</p><p className="mt-1 text-[11px] text-white/55">See your options for practising it again.</p></Link>
              <Link href="/my-reports" className={`${buttonStyles.secondary} w-full`}>Back to My Reports</Link>
              <button type="button" onClick={() => window.print()} className={`${buttonStyles.ghost} w-full`}><Printer className="h-4 w-4" /> Print feedback</button>
            </div>
          </Panel>
        </aside>
      </div>
    </main>
  );
}
