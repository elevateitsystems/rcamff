"use client";

import Link from "next/link";
import { use, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ClipboardList, Clock3, Coins, FilePlus2, GraduationCap, Lock, PencilLine, Stethoscope, Target, Timer } from "lucide-react";
import { caseTypeLabel } from "@/lib/demo-data";
import { caseLocked, coachBlocker, examBlocker } from "@/lib/entitlements";
import { formatDate, formatDateTime } from "@/lib/progress";
import { activeAttemptFor, attemptSecondsLeft, useEntitlements } from "@/lib/store/account";
import { usePublishedCaseQuery } from "@/lib/store/content";
import { mergeSections } from "@/lib/store/regions";
import { latestDraftFor, useDrafts, useDraftsQuery, useReports, useReportsQuery } from "@/lib/store/reports";
import { errorMessage, isApiError } from "@/lib/api/errors";
import { useSessionUser } from "@/app/components/SessionProvider";
import { ExamStartDialog } from "@/app/components/ui/ExamStartDialog";
import { Chip, EmptyState, Panel, buttonStyles } from "@/app/components/ui/Primitives";
import { XrayViewer } from "@/app/components/ui/XrayViewer";
import { CaseAttributionBanner } from "@/app/components/ui/Attribution";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

export default function CaseOverviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const user = useSessionUser();
  const caseQuery = usePublishedCaseQuery(id);
  const caseData = caseQuery.data;
  const reportsQuery = useReportsQuery();
  const draftsQuery = useDraftsQuery();
  const reports = useReports(user.id);
  const drafts = useDrafts(user.id);
  const entitlements = useEntitlements(user);
  const [examOpen, setExamOpen] = useState(false);
  const caseMissing = isApiError(caseQuery.error, "NOT_FOUND");
  const hydrated = caseMissing || (!!caseData && !!reportsQuery.data && !!draftsQuery.data && entitlements.ready) || (!!caseQuery.error && !caseData);

  const attempts = useMemo(() => reports.filter((report) => report.caseId === id), [reports, id]);

  if (!hydrated) return <BrandLoader label="Loading case" />;
  if (!caseData && !caseMissing) {
    return (
      <main className="mx-auto max-w-lg px-4 py-20 text-white">
        <EmptyState icon={ClipboardList} title="Case unavailable" description={errorMessage(caseQuery.error, "We couldn't load this case. Please try again.")} action={<button type="button" onClick={() => caseQuery.refetch()} className={buttonStyles.primary}>Try again</button>} />
      </main>
    );
  }
  if (!caseData) {
    return (
      <main className="mx-auto max-w-lg px-4 py-20 text-white">
        <EmptyState icon={ClipboardList} title="Case not available" description="This case has been removed or is not yet published." action={<Link href="/cases" className={buttonStyles.primary}>Browse the Case Library</Link>} />
      </main>
    );
  }

  const locked = caseLocked(entitlements, caseData);
  const coachBlock = coachBlocker(entitlements, caseData, reports);
  const examBlock = examBlocker(entitlements, caseData);
  const draft = latestDraftFor(drafts, caseData.id);
  const activeAttempt = activeAttemptFor(entitlements.account, caseData.id);
  const activeSecondsLeft = activeAttempt ? attemptSecondsLeft(activeAttempt) : 0;

  return (
    <main className="mx-auto w-full max-w-[1480px] px-3 py-5 text-white sm:px-5 lg:px-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs">
        <Link href="/cases" className="inline-flex items-center gap-1.5 font-semibold text-brand-400 hover:text-brand-300"><ArrowLeft className="h-4 w-4" /> Case Library</Link>
        <span className="text-white/30">/</span><span className="text-white/60">{caseData.code}</span>
      </nav>

      <header className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <Chip tone="brand">{caseData.code}</Chip><Chip>{caseData.region}</Chip><Chip>{caseData.difficulty}</Chip><Chip>{caseTypeLabel(caseData)}</Chip><Chip><Clock3 className="h-3 w-3" />~{caseData.averageCompletionMinutes} min</Chip>
            {caseData.access === "free" ? <Chip tone="free">Free case</Chip> : locked ? <Chip tone="locked"><Lock className="h-3 w-3" /> Full library</Chip> : <Chip tone="brand">Included in your pass</Chip>}
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{caseData.title}</h1>
          <p className="mt-1 text-sm text-brand-300">{caseData.subtitle}</p>
        </div>
        <p className="text-xs text-white/50">Previewing this case does not use an Examiner attempt.</p>
      </header>

      <CaseAttributionBanner caseItem={caseData} className="mt-5" />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <Panel className="p-4">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold"><Stethoscope className="h-4 w-4 text-brand-400" /> {caseData.examination}</h2>
          <XrayViewer caseItem={caseData} priority />
        </Panel>

        <div className="space-y-4">
          <Panel className="p-5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-400">Presenting question</p>
            <p className="mt-1.5 text-base font-semibold leading-6">{caseData.presentingQuestion}</p>
            <dl className="mt-4 grid gap-3 border-t border-border-subtle pt-4 text-xs sm:grid-cols-2">
              <div className="sm:col-span-2"><dt className="font-semibold text-white/50">Patient history</dt><dd className="mt-1 leading-6 text-white/80">{caseData.patient.clinicalHistory}</dd></div>
              <div><dt className="font-semibold text-white/50">Patient</dt><dd className="mt-1 text-white/80">{caseData.patient.age}-year-old {caseData.patient.gender.toLowerCase()}</dd></div>
              <div><dt className="font-semibold text-white/50">Referral</dt><dd className="mt-1 text-white/80">{caseData.patient.indication}</dd></div>
              <div><dt className="font-semibold text-white/50">Examination type</dt><dd className="mt-1 text-white/80">{caseData.examination}</dd></div>
              <div><dt className="font-semibold text-white/50">Views</dt><dd className="mt-1 text-white/80">{caseData.views.map((view) => view.label).join(", ")}</dd></div>
            </dl>
          </Panel>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
            <Panel className="p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold"><Target className="h-4 w-4 text-brand-400" /> Learning objectives</h2>
              <ul className="mt-3 space-y-2 text-xs leading-5 text-white/75">{caseData.learningObjectives.map((objective) => <li key={objective} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400" />{objective}</li>)}</ul>
            </Panel>
            <Panel className="p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold"><PencilLine className="h-4 w-4 text-brand-400" /> Reporting task</h2>
              <p className="mt-3 text-xs leading-6 text-white/75">{caseData.reportingTask}</p>
            </Panel>
          </div>
        </div>
      </div>

      {locked && (
        <div className="mt-5 flex flex-col gap-3 rounded-xl border border-amber-400/40 bg-amber-400/[0.08] p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 text-sm text-amber-50/90"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />{coachBlock}</p>
          <div className="flex shrink-0 flex-wrap gap-2"><Link href="/pricing" className={buttonStyles.primary}>View passes</Link><Link href="/cases?access=free" className={buttonStyles.secondary}>Free cases</Link></div>
        </div>
      )}

      <h2 className="mt-7 text-base font-bold">Choose how to report this case</h2>
      <div className="mt-3 grid gap-4 lg:grid-cols-2">
        <section className={`rounded-xl border p-5 ${locked ? "border-border-subtle bg-surface/60" : "border-amber-400/50 bg-amber-400/[0.06]"}`}>
          <div className="flex items-start justify-between gap-3">
            <div><h3 className="flex items-center gap-2 text-base font-bold"><GraduationCap className="h-5 w-5 text-amber-300" /> Coach Mode</h3><p className="mt-1 text-xs text-white/60">Learn and practise with structured guidance.</p></div>
            <Chip tone="coach">{entitlements.fullLibrary ? "Unlimited" : "Free case"}</Chip>
          </div>
          <ul className="mt-4 space-y-1.5 text-xs text-white/75">
            <li>• Six structured sections: {mergeSections(caseData.reportSections).map((section) => section.title).join(", ")}</li>
            <li>• Contextual coach: guiding questions, hints, terminology and Knowledge Base links</li>
            <li>• Quick Glossary · no timer · save drafts and come back later</li>
          </ul>
          {!locked && coachBlock && <p className="mt-4 rounded-lg border border-amber-400/40 bg-background/50 p-3 text-xs text-amber-100">{coachBlock} <Link href="/pricing" className="font-semibold underline">View passes</Link></p>}
          <div className="mt-5 flex flex-wrap gap-2">
            {draft && !locked && <Link href={`/workspace/${caseData.id}?mode=coach&draft=${draft.id}`} className={buttonStyles.coach}><PencilLine className="h-4 w-4" /> Continue draft</Link>}
            {!coachBlock && <Link href={`/workspace/${caseData.id}?mode=coach${draft ? "&new=1" : ""}`} className={draft ? buttonStyles.secondary : buttonStyles.coach}>{draft ? <><FilePlus2 className="h-4 w-4" /> Start a new attempt</> : <>Start in Coach Mode <ArrowRight className="h-4 w-4" /></>}</Link>}
          </div>
          {draft && !locked && <p className="mt-2 text-[11px] text-white/50">Draft last saved {formatDateTime(draft.updatedAt)}.</p>}
        </section>

        <section className={`rounded-xl border p-5 ${examBlock && !activeAttempt ? "border-border-subtle bg-surface/60" : "border-[#b57bff]/55 bg-[#b57bff]/[0.07]"}`}>
          <div className="flex items-start justify-between gap-3">
            <div><h3 className="flex items-center gap-2 text-base font-bold"><Timer className="h-5 w-5 text-[#cfa6ff]" /> Examiner Mode</h3><p className="mt-1 text-xs text-white/60">Test yourself under timed exam conditions.</p></div>
            <Chip tone="exam"><Coins className="h-3 w-3" /> {entitlements.examiner.remaining} attempt{entitlements.examiner.remaining === 1 ? "" : "s"} left</Chip>
          </div>
          <ul className="mt-4 space-y-1.5 text-xs text-white/75">
            <li>• One REPORT field and a separate CLINICAL IMPRESSION field</li>
            <li>• {caseData.examMinutes}-minute countdown · no coaching, hints or glossary</li>
            <li>• Uses 1 Examiner attempt when you confirm the start — marking shown after submission</li>
          </ul>
          {activeAttempt ? (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link href={`/workspace/${caseData.id}?mode=exam&attempt=${activeAttempt.id}`} className={buttonStyles.exam}>{activeSecondsLeft > 0 ? "Resume attempt in progress" : "Open attempt to submit"} <ArrowRight className="h-4 w-4" /></Link>
              <span className="text-[11px] text-white/55">{activeSecondsLeft > 0 ? `${Math.ceil(activeSecondsLeft / 60)} min remaining · no extra attempt is used` : "Time expired — submit your report for marking"}</span>
            </div>
          ) : examBlock ? (
            <div className="mt-4 rounded-lg border border-[#b57bff]/35 bg-background/50 p-3 text-xs text-white/75">
              <p>{examBlock}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {locked ? <Link href="/pricing" className={buttonStyles.secondary}>View passes</Link> : <Link href="/profile?tab=billing" className={buttonStyles.exam}><Coins className="h-4 w-4" /> Top up attempts</Link>}
              </div>
            </div>
          ) : (
            <button type="button" onClick={() => setExamOpen(true)} className={`${buttonStyles.exam} mt-5`}>Start Examiner attempt <ArrowRight className="h-4 w-4" /></button>
          )}
        </section>
      </div>

      <ExamStartDialog open={examOpen} onClose={() => setExamOpen(false)} caseItem={caseData} remaining={entitlements.examiner.remaining} />

      <Panel className="mt-6 overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-5 py-4"><h2 className="flex items-center gap-2 text-sm font-bold"><BookOpen className="h-4 w-4 text-brand-400" /> Your attempts on this case</h2><Link href="/my-reports" className="text-xs font-semibold text-brand-400 hover:text-brand-300">My Reports →</Link></div>
        {attempts.length ? (
          <ul className="divide-y divide-border-subtle border-t border-border-subtle">
            {attempts.map((attempt) => (
              <li key={attempt.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-xs">
                <span className="flex items-center gap-2"><Chip tone={attempt.mode === "coach" ? "coach" : "exam"}>{attempt.mode === "coach" ? "Coach" : "Examiner"}</Chip><span className="text-white/60">{formatDate(attempt.submittedAt)}</span></span>
                <span className="flex items-center gap-4"><b className="text-brand-300">{attempt.feedback.score}%</b><Link href={`/workspace/${caseData.id}/feedback?report=${attempt.id}`} className="font-semibold text-brand-400 hover:underline">Feedback</Link><Link href={`/workspace/${caseData.id}/gold-standard?report=${attempt.id}`} className="font-semibold text-white/60 hover:text-white">Gold Standard</Link></span>
              </li>
            ))}
          </ul>
        ) : <p className="border-t border-border-subtle px-5 py-5 text-xs text-white/55">No submitted attempts yet. Your feedback and Gold Standard comparison unlock after you submit a report.</p>}
      </Panel>
    </main>
  );
}
