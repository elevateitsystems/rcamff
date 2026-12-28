"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Activity, ArrowRight, BarChart3, BookOpen, BookmarkCheck, Coins, Compass, FileText, GraduationCap, LibraryBig, PartyPopper, PencilLine, ShieldCheck, Sparkles, Target, Timer, Wallet } from "lucide-react";
import { caseThumbnail } from "@/lib/demo-data";
import { useRegions } from "@/lib/store/regions";
import type { StudentCase as CaseItem } from "@/lib/api/types";
import { caseLocked } from "@/lib/entitlements";
import { domainArticles, reportDomains } from "@/lib/feedback/engine";
import { chooseNextCase, formatDate, scoreTone } from "@/lib/progress";
import { useProgress } from "@/lib/store/progress";
import { attemptSecondsLeft, useEntitlements } from "@/lib/store/account";
import { usePublished } from "@/lib/store/content";
import { useLearning } from "@/lib/store/learning";
import { useDrafts, useReports, useReportsQuery } from "@/lib/store/reports";
import { useSessionUser } from "@/app/components/SessionProvider";
import { Chip, Panel, PanelHeader, ScoreRing, TextLink, buttonStyles } from "@/app/components/ui/Primitives";
import { PurchaseButton } from "@/app/components/ui/Purchase";
import { XrayImage } from "@/app/components/ui/XrayImage";

const focusTips: Record<string, string> = {
  adequacy: "Before describing any finding today, state the projections and whether each is adequate for the clinical question.",
  alignment: "Name the reference line or relationship you checked for every joint you report today.",
  bones: "Trace every cortex in the same fixed order — then go back once more for a second finding.",
  cartilage: "Describe joint spaces by compartment and comment on congruity, even when normal.",
  softTissues: "Look for the soft-tissue sign before you conclude there is no injury.",
  impression: "Write your impression first in one sentence, then check your findings support it.",
};

function ScoreChart({ scores }: { scores: number[] }) {
  if (scores.length < 2) return <div className="mt-3 grid h-28 place-items-center rounded-lg border border-dashed border-border-subtle text-center text-[11px] text-white/50">Your score trend appears after two submitted reports.</div>;
  const points = scores.slice(-8);
  const x = (index: number) => 38 + (index * 306) / (points.length - 1);
  const y = (score: number) => 96 - (score / 100) * 80;
  const line = points.map((score, index) => `${index ? "L" : "M"}${x(index)} ${y(score)}`).join(" ");
  return (
    <svg viewBox="0 0 360 110" role="img" aria-label={`Your last ${points.length} report scores: ${points.join(", ")}`} className="mt-3 h-28 w-full overflow-visible">
      {[25, 50, 75, 100].map((value) => <g key={value}><line x1="34" y1={y(value)} x2="350" y2={y(value)} stroke="rgba(255,255,255,.08)" /><text x="0" y={y(value) + 3} fill="rgba(255,255,255,.45)" fontSize="8">{value}%</text></g>)}
      <path d={`${line} L${x(points.length - 1)} 96 L38 96 Z`} fill="rgba(46,181,161,.12)" />
      <path d={line} fill="none" stroke="#2eb5a1" strokeWidth="2" />
      {points.map((score, index) => <circle key={index} cx={x(index)} cy={y(score)} r="3" fill="#1c3040" stroke="#2eb5a1" strokeWidth="2" />)}
    </svg>
  );
}

function MiniCase({ caseItem, locked }: { caseItem: CaseItem; locked: boolean }) {
  return (
    <Link href={`/cases/${caseItem.id}`} className="flex items-center gap-3 rounded-lg border border-border-subtle bg-background p-2.5 transition hover:border-brand-400">
      <span className="relative h-12 w-14 shrink-0 overflow-hidden rounded-md bg-black"><XrayImage src={caseThumbnail(caseItem)} alt="" label={caseItem.region} sizes="56px" fit="cover" compact /></span>
      <span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold">{caseItem.title}</span><span className="mt-0.5 block text-[10px] text-white/50">{caseItem.code} · {caseItem.difficulty}{locked ? " · needs a pass" : ""}</span></span>
      <ArrowRight className="h-4 w-4 shrink-0 text-brand-400" />
    </Link>
  );
}

export function StudentDashboard() {
  const user = useSessionUser();
  const welcome = useSearchParams().get("welcome") === "1";
  const reportsQuery = useReportsQuery();
  const reports = useReports(user.id);
  const drafts = useDrafts(user.id);
  const learning = useLearning(user.id);
  const cases = usePublished("cases");
  const regions = useRegions();
  const articles = usePublished("articles");
  const entitlements = useEntitlements(user);
  // Data-driven panels wait for the first responses instead of flashing empty states.
  const hydrated = !!reportsQuery.data && entitlements.ready;
  const [dayOfMonth] = useState(() => new Date().getDate());

  const { progress, recommendedCaseId } = useProgress(reports);
  const canOpen = (item: CaseItem) => !caseLocked(entitlements, item);
  const nextCase = useMemo(() => chooseNextCase(cases, reports, recommendedCaseId, { canOpen: (item) => !caseLocked(entitlements, item) }), [cases, reports, recommendedCaseId, entitlements]);
  const latestDraft = useMemo(() => [...drafts].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0], [drafts]);
  const draftCase = latestDraft ? cases.find((item) => item.id === latestDraft.caseId) : undefined;
  // An expired attempt stays "active" until the backend has marked it, so a running one is shown first.
  const activeAttempts = entitlements.account.attempts.filter((attempt) => attempt.status === "active");
  const runningAttempt = activeAttempts.find((attempt) => attemptSecondsLeft(attempt) > 0);
  const activeAttempt = runningAttempt ?? activeAttempts[0];
  const firstName = user.name.replace(/^Dr\.?\s+/i, "").split(" ")[0];
  const hasReports = progress.totalReports > 0;

  // Today's Clinical Focus: the weakest domain (or a rotating one for new students) with a matching case.
  const focusDomain = progress.weaknesses[0]?.key ?? reportDomains[dayOfMonth % reportDomains.length].key;
  const focusTitle = reportDomains.find((domain) => domain.key === focusDomain)?.title ?? "Reporting";
  const focusArticle = articles.find((article) => article.slug === domainArticles[focusDomain]);
  const recommendations = useMemo(() => {
    const attempted = new Set(reports.map((report) => report.caseId));
    return cases.filter((item) => item.id !== nextCase?.id).sort((a, b) => Number(attempted.has(a.id)) - Number(attempted.has(b.id)) || Number(caseLocked(entitlements, a)) - Number(caseLocked(entitlements, b))).slice(0, 3);
  }, [cases, entitlements, nextCase, reports]);
  const recommendedArticles = useMemo(() => {
    const slugs = [...new Set([...progress.weaknesses.map((domain) => domainArticles[domain.key]), "clear-impression", "technical-adequacy"])];
    return slugs.map((slug) => articles.find((article) => article.slug === slug)).filter((article): article is NonNullable<typeof article> => Boolean(article)).slice(0, 3);
  }, [articles, progress.weaknesses]);

  const activity = useMemo(() => {
    const items = [
      ...reports.slice(0, 6).map((report) => ({ key: report.id, at: report.submittedAt, label: `Submitted ${report.caseCode} in ${report.mode === "coach" ? "Coach" : "Examiner"} Mode`, detail: `${report.feedback.score}% · ${report.feedback.gradeLabel}`, href: `/workspace/${report.caseId}/feedback?report=${report.id}`, icon: FileText })),
      ...learning.activity.slice(0, 6).map((event, index) => ({ key: `${event.kind}-${event.ref}-${event.at}-${index}`, at: event.at, label: `${event.kind === "article" ? "Read" : event.kind === "glossary" ? "Looked up" : "Opened"} ${event.label}`, detail: event.kind === "article" ? "Knowledge Base" : event.kind === "glossary" ? "Glossary" : "Reporting Toolkit", href: event.kind === "article" ? `/knowledge-base/${event.ref}` : event.kind === "glossary" ? `/glossary/${event.ref}` : "/toolkit", icon: event.kind === "article" ? LibraryBig : BookOpen })),
    ];
    return items.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 6);
  }, [learning.activity, reports]);

  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto w-full max-w-[1480px] px-3 sm:px-5 lg:px-6">
        <section className="relative isolate min-h-[260px] overflow-hidden rounded-b-xl border-x border-b border-white/[0.07] bg-background">
          <div className="absolute inset-0 -z-20"><Image src="/assets/students at study table.png" alt="" fill priority sizes="(max-width: 1024px) 100vw, calc(100vw - 320px)" className="object-cover object-[58%_48%] lg:object-[58%_35%]" /></div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background from-15% via-background/85 via-50% to-background/20" />
          <div className="flex min-h-[260px] items-center px-5 py-7 sm:px-7 lg:px-8">
            <div className="max-w-xl">
              {welcome && <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-400/40 bg-brand-400/10 px-3 py-1 text-[11px] font-semibold text-brand-300"><PartyPopper className="h-3.5 w-3.5" /> Your {entitlements.plan.name} access is active</p>}
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{hasReports ? `Welcome back, ${firstName}.` : `Welcome, ${firstName}.`}</h1>
              <p className="mt-2 text-sm text-white/75">{hasReports ? `${progress.totalReports} reports completed · ${progress.averageScore}% average score.` : "Pick a case, write your own report and get structured feedback the moment you submit."}</p>
              <p className="mt-1 text-xs text-white/55">{entitlements.plan.name}{entitlements.daysLeft !== null ? ` · ${entitlements.daysLeft} days left` : ""} · {hydrated ? entitlements.examiner.remaining : "–"} Examiner attempts remaining</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={nextCase ? `/cases/${nextCase.id}` : "/cases"} className={buttonStyles.primary}><FileText className="h-4 w-4" /> Start Report</Link>
                {hydrated && latestDraft && draftCase ? (
                  <Link href={`/workspace/${latestDraft.caseId}?mode=coach&draft=${latestDraft.id}`} className={`${buttonStyles.secondary} bg-black/40 backdrop-blur`}><PencilLine className="h-4 w-4" /> Continue draft</Link>
                ) : <Link href="/cases" className={`${buttonStyles.secondary} bg-black/40 backdrop-blur`}><Compass className="h-4 w-4" /> Browse Case Library</Link>}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="mx-auto w-full max-w-[1480px] space-y-4 px-3 py-4 sm:px-5 lg:px-6">

        {hydrated && activeAttempt && (
          <Link href={`/workspace/${activeAttempt.caseId}?mode=exam&attempt=${activeAttempt.id}`} className="flex items-center justify-between gap-3 rounded-xl border border-[#b57bff]/55 bg-[#b57bff]/10 p-4 text-sm transition hover:border-[#b57bff]">
            <span className="flex items-center gap-2"><Timer className="h-4 w-4 text-[#cfa6ff]" /> {runningAttempt ? "You have an Examiner attempt in progress — the timer is still running." : "Time is up on your Examiner attempt. It will be marked automatically, or you can submit it now."}</span>
            <span className="shrink-0 font-bold text-[#dcc2ff]">{runningAttempt ? "Resume" : "Open"} →</span>
          </Link>
        )}

        <section className="grid gap-4 lg:grid-cols-3">
          <Panel className="p-5">
            <PanelHeader icon={PencilLine} title="Continue Draft" subtitle="Pick up where you left off." action={<TextLink href="/my-reports">All drafts</TextLink>} />
            {hydrated && latestDraft && draftCase ? (
              <div className="mt-4 rounded-lg border border-amber-400/40 bg-amber-400/[0.06] p-4">
                <p className="text-sm font-semibold">{draftCase.title}</p>
                <p className="mt-1 text-[11px] text-white/55">{draftCase.code} · Coach Mode · saved {formatDate(latestDraft.updatedAt)}</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.08]"><div className="h-full rounded-full bg-amber-400" style={{ width: `${(reportDomains.filter((domain) => latestDraft.sections[domain.key]?.trim()).length / reportDomains.length) * 100}%` }} /></div>
                <p className="mt-1.5 text-[11px] text-white/55">{reportDomains.filter((domain) => latestDraft.sections[domain.key]?.trim()).length} of 6 sections written{drafts.length > 1 ? ` · ${drafts.length - 1} more draft${drafts.length > 2 ? "s" : ""}` : ""}</p>
                <Link href={`/workspace/${latestDraft.caseId}?mode=coach&draft=${latestDraft.id}`} className={`${buttonStyles.coach} mt-4`}>Resume draft <ArrowRight className="h-4 w-4" /></Link>
              </div>
            ) : <p className="mt-4 rounded-lg border border-dashed border-border-subtle p-4 text-xs text-white/55">No drafts in progress. Drafts save automatically while you write in Coach Mode.</p>}
          </Panel>

          <Panel className="p-5">
            <PanelHeader icon={Target} title="Today's Clinical Focus" subtitle={progress.weaknesses[0] ? `Based on your weakest domain: ${focusTitle}` : `Daily focus: ${focusTitle}`} />
            <p className="mt-4 text-sm leading-6 text-white/85">{focusTips[focusDomain]}</p>
            <div className="mt-4 space-y-2">
              {nextCase && <MiniCase caseItem={nextCase} locked={!canOpen(nextCase)} />}
              {focusArticle && <Link href={`/knowledge-base/${focusArticle.slug}`} className="flex items-center gap-2 rounded-lg border border-border-subtle bg-background p-3 text-xs transition hover:border-brand-400"><LibraryBig className="h-4 w-4 text-brand-400" /> Read: {focusArticle.title}</Link>}
            </div>
          </Panel>

          <Panel className="p-5">
            <PanelHeader icon={Wallet} title="Access & Examiner attempts" action={<Chip tone={entitlements.planActive ? "brand" : "warn"}>{entitlements.planActive ? "Active" : "Expired"}</Chip>} />
            <p className="mt-4 text-base font-bold">{entitlements.plan.name}</p>
            <p className="text-xs text-white/55">{entitlements.endsAt ? `Access until ${formatDate(entitlements.endsAt)} (${entitlements.daysLeft} days)` : entitlements.plan.summary}</p>
            <div className="mt-4 rounded-lg border border-[#b57bff]/35 bg-[#b57bff]/[0.07] p-3">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#dcc2ff]"><Coins className="h-3.5 w-3.5" /> Examiner attempts remaining</p>
              <p className="mt-1 text-2xl font-bold">{hydrated ? entitlements.examiner.remaining : "–"}<span className="text-xs font-medium text-white/55"> of {entitlements.examiner.total} · {entitlements.examiner.used} used</span></p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <PurchaseButton productId="topup-1" className={buttonStyles.exam}><Coins className="h-4 w-4" /> Top up</PurchaseButton>
              {!entitlements.fullLibrary ? <Link href="/pricing" className={buttonStyles.primary}>Upgrade</Link> : <Link href="/profile?tab=billing" className={buttonStyles.secondary}>Manage billing</Link>}
            </div>
          </Panel>
        </section>

        <Panel className="p-5">
          <PanelHeader icon={Compass} title="Quick Start by body region" subtitle="Jump into the Case Library filtered to a region." action={<TextLink href="/cases">Case Library</TextLink>} />
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {regions.filter(({ region }) => cases.some((item) => item.region === region)).slice(0, 6).map(({ region }) => {
              const regionCases = cases.filter((item) => item.region === region);
              const available = regionCases.filter(canOpen).length;
              return (
                <Link key={region} href={`/cases?region=${encodeURIComponent(region)}`} className="group rounded-lg border border-border-subtle bg-background p-3 transition hover:border-brand-400">
                  <p className="text-sm font-bold group-hover:text-brand-300">{region}</p>
                  <p className="mt-1 text-[11px] text-white/50">{regionCases.length} case{regionCases.length === 1 ? "" : "s"}{!entitlements.fullLibrary && ` · ${available} free`}</p>
                </Link>
              );
            })}
          </div>
        </Panel>

        <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <Panel className="p-5">
            <PanelHeader icon={BarChart3} title="Your progress" action={<TextLink href="/progress">Progress dashboard</TextLink>} />
            <div className="mt-4 grid gap-4 sm:grid-cols-[140px_1fr]">
              <div className="flex flex-col items-center justify-center border-b border-border-subtle pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
                <ScoreRing score={progress.averageScore} label="average" />
                <p className="mt-3 text-center text-[11px] text-white/50">{progress.trend === null ? "Trend after 6 reports" : progress.trend >= 0 ? `↑ ${progress.trend}% on recent reports` : `↓ ${Math.abs(progress.trend)}% on recent reports`}</p>
              </div>
              <div>
                <ScoreChart scores={progress.timeline.map((point) => point.score)} />
                <div className="mt-2 grid grid-cols-3 gap-3 border-t border-border-subtle pt-3 text-xs">
                  <div><p className="text-[10px] text-white/50">Reports completed</p><p className="mt-1 text-base font-bold">{progress.totalReports}</p></div>
                  <div><p className="text-[10px] text-white/50">Cases completed</p><p className="mt-1 text-base font-bold">{progress.casesCompleted}</p></div>
                  <div><p className="text-[10px] text-white/50">Examiner average</p><p className="mt-1 text-base font-bold">{progress.examAverage === null ? "–" : `${progress.examAverage}%`}</p></div>
                </div>
              </div>
            </div>
          </Panel>

          <Panel className="p-5">
            <PanelHeader icon={Sparkles} title="Strengths & areas to improve" />
            {hasReports ? (
              <div className="mt-4 space-y-3">
                {[...progress.strengths.slice(0, 2).map((domain) => ({ ...domain, strong: true })), ...progress.weaknesses.slice(0, 2).map((domain) => ({ ...domain, strong: false }))].map((domain) => (
                  <div key={`${domain.strong}-${domain.key}`} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5 text-xs">
                    <span className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${domain.strong ? "bg-brand-400" : "bg-amber-400"}`} />{domain.title} <span className="text-white/45">{domain.strong ? "strength" : "to improve"}</span></span>
                    <b>{domain.average}%</b>
                    <div className="col-span-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]"><div className={`h-full rounded-full ${domain.strong ? "bg-brand-400" : "bg-amber-400"}`} style={{ width: `${domain.average}%` }} /></div>
                  </div>
                ))}
              </div>
            ) : <p className="mt-4 rounded-lg border border-dashed border-border-subtle p-4 text-xs text-white/55">Complete your first report to see your strengths and focus areas.</p>}
          </Panel>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <Panel className="overflow-hidden">
            <div className="p-5"><PanelHeader icon={FileText} title="Recent reports & assessment results" action={<TextLink href="/my-reports">My Reports</TextLink>} /></div>
            {hasReports ? (
              <ul className="divide-y divide-border-subtle border-t border-border-subtle">
                {reports.slice(0, 5).map((report) => (
                  <li key={report.id}>
                    <Link href={`/workspace/${report.caseId}/feedback?report=${report.id}`} className="flex items-center gap-3 px-5 py-3 text-xs transition hover:bg-white/[0.03]">
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 text-[11px] font-bold ${scoreTone(report.feedback.score)}`}>{report.feedback.score}</span>
                      <span className="min-w-0 flex-1"><span className="block truncate font-semibold">{report.caseTitle}</span><span className="block text-[11px] text-white/50">{report.caseCode} · {report.mode === "coach" ? "Coach" : "Examiner"} · {formatDate(report.submittedAt)}</span></span>
                      <Chip tone={report.mode === "coach" ? "coach" : "exam"}>{report.feedback.grade}</Chip>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : <p className="border-t border-border-subtle px-5 py-6 text-xs text-white/55">No reports yet. Your submitted reports and scores will appear here.</p>}
          </Panel>

          <Panel className="p-5">
            <PanelHeader icon={Activity} title="Recent learning activity" />
            {activity.length ? (
              <ul className="mt-4 space-y-3">
                {activity.map(({ key, at, label, detail, href, icon: Icon }) => (
                  <li key={key}><Link href={href} className="flex items-start gap-3 text-xs transition hover:text-brand-300"><span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md bg-brand-400/10 text-brand-400"><Icon className="h-3.5 w-3.5" /></span><span className="min-w-0"><span className="block truncate font-semibold">{label}</span><span className="block text-[11px] text-white/50">{detail} · {formatDate(at)}</span></span></Link></li>
                ))}
              </ul>
            ) : <p className="mt-4 text-xs text-white/55">Your reports and the learning resources you open will appear here.</p>}
          </Panel>
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <Panel className="p-5">
            <PanelHeader icon={GraduationCap} title="Recommended cases" action={<TextLink href="/cases">All cases</TextLink>} />
            <div className="mt-4 space-y-2">{recommendations.map((item) => <MiniCase key={item.id} caseItem={item} locked={!canOpen(item)} />)}</div>
          </Panel>
          <Panel className="p-5">
            <PanelHeader icon={BookmarkCheck} title="Recommended resources" subtitle="Chosen from the areas you're working on." />
            <div className="mt-4 space-y-2">
              {recommendedArticles.map((article) => <Link key={article.slug} href={`/knowledge-base/${article.slug}`} className="flex items-center gap-3 rounded-lg border border-border-subtle bg-background p-3 text-xs transition hover:border-brand-400"><LibraryBig className="h-4 w-4 text-brand-400" /><span className="flex-1">{article.title}</span><span className="text-white/45">{article.readTime}</span></Link>)}
              <Link href="/toolkit" className="flex items-center gap-3 rounded-lg border border-border-subtle bg-background p-3 text-xs transition hover:border-brand-400"><ShieldCheck className="h-4 w-4 text-brand-400" /><span className="flex-1">Reporting Toolkit — regional checklists</span></Link>
            </div>
          </Panel>
        </section>
      </div>
    </main>
  );
}

