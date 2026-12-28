"use client";

import Link from "next/link";
import { use } from "react";
import { ArrowLeft, Award, Lock } from "lucide-react";
import type { ReportDomain } from "@/lib/feedback/engine";
import { useSections } from "@/lib/store/regions";
import { usePublishedCaseQuery } from "@/lib/store/content";
import { useReportQuery } from "@/lib/store/reports";
import { useSessionUser } from "@/app/components/SessionProvider";
import { Chip, EmptyState, buttonStyles } from "@/app/components/ui/Primitives";
import { BrandLoader } from "@/app/components/ui/BrandLoader";

export default function GoldStandardPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ report?: string }> }) {
  const { id } = use(params);
  const { report: reportId } = use(searchParams);
  useSessionUser();
  const caseQuery = usePublishedCaseQuery(id);
  const reportQuery = useReportQuery(reportId ?? null);
  const caseData = caseQuery.data;
  const report = reportQuery.data;
  const sectionList = useSections(caseData);
  const gold = report?.goldStandard;

  if (caseQuery.loading || reportQuery.loading) return <BrandLoader label="Loading the Gold Standard" />;
  // The reference report is a learning reward: it unlocks only after the student has submitted their own.
  if (!caseData || !report || report.caseId !== caseData.id) {
    return (
      <main className="mx-auto max-w-lg px-4 py-20 text-white">
        <EmptyState icon={Award} title="Report this case first" description="The Gold Standard unlocks after you submit your own report, so you can compare your interpretation with the reference." action={<Link href={caseData ? `/cases/${caseData.id}` : "/cases"} className={buttonStyles.primary}>Open the case</Link>} />
      </main>
    );
  }

  const domainText = (key: ReportDomain) => {
    if (report.mode === "coach") return report.sections?.[key]?.trim() ?? "";
    return key === "impression" ? report.impression?.trim() ?? "" : "";
  };

  return (
    <main className="mx-auto w-full max-w-[1480px] px-3 py-5 text-white sm:px-5 lg:px-6">
      <Link href={`/workspace/${caseData.id}/feedback?report=${report.id}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-400 hover:text-brand-300"><ArrowLeft className="h-4 w-4" /> Back to feedback</Link>
      <header className="mt-4">
        <div className="flex flex-wrap gap-1.5"><Chip tone="brand">{caseData.code}</Chip><Chip>Educational reference</Chip></div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Gold Standard comparison</h1>
        <p className="mt-1 text-sm text-white/60">{caseData.title} — your submitted report beside the reference, section by section.</p>
      </header>

      {report.mode === "exam" && (
        <section className="mt-5 rounded-xl border border-border-subtle bg-surface p-5">
          <h2 className="flex items-center gap-2 text-sm font-bold">Your report (Examiner Mode) <Chip><Lock className="h-3 w-3" /> Read-only</Chip></h2>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-white/80">{report.text?.trim() || "No report text submitted."}</p>
        </section>
      )}

      <div className="mt-5 space-y-3">
        {sectionList.map((domain) => {
          const mine = domainText(domain.key);
          const showMine = report.mode === "coach" || domain.key === "impression";
          return (
            <section key={domain.key} className={`grid gap-3 rounded-xl border border-border-subtle bg-surface p-4 ${showMine ? "lg:grid-cols-2" : ""}`}>
              {showMine && <div><p className="text-[11px] font-bold uppercase tracking-wider text-white/50">Your {domain.title.toLowerCase()}</p><p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-white/80">{mine || <span className="italic text-white/40">Not completed</span>}</p></div>}
              <div className="rounded-lg border border-brand-400/40 bg-brand-400/[0.05] p-3"><p className="text-[11px] font-bold uppercase tracking-wider text-brand-300">Reference · {domain.title}</p><p className="mt-1 text-sm leading-6 text-white/85">{gold?.sections[domain.key] || <span className="italic text-white/40">Not available</span>}</p></div>
            </section>
          );
        })}
      </div>
      {gold?.author && <p className="mt-4 text-[11px] text-white/45">{gold.author}</p>}
      <div className="mt-5 flex flex-wrap gap-2"><Link href={`/cases/${caseData.id}`} className={buttonStyles.primary}>Try this case again</Link><Link href="/my-reports" className={buttonStyles.secondary}>My Reports</Link></div>
    </main>
  );
}
