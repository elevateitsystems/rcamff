import Image from "next/image";
import Link from "next/link";
import type { RecentReportData } from "@/app/lib/content";
import { ChevronRightIcon } from "@/app/components/icons";
import { ReportScoreBadge } from "./ReportScoreBadge";

const gridCols =
  "grid-cols-2 gap-y-4 sm:grid-cols-[minmax(0,2.1fr)_minmax(0,1.15fr)_minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:gap-4";

export function ReportRow({
  image,
  caseTitle,
  caseSubtitle,
  examination,
  score,
  date,
  href,
}: RecentReportData) {
  return (
    <div className={`grid ${gridCols} px-5 py-4 sm:px-6`}>
      <div className="col-span-2 flex items-center gap-3 sm:col-span-1">
        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-border-subtle bg-background">
          <Image src={image} alt="" fill className="object-cover" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{caseTitle}</p>
          <p className="truncate text-xs text-white/40">{caseSubtitle}</p>
        </div>
      </div>

      <div className="flex items-center text-sm text-white/60">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-white/35 sm:hidden">
          Examination:&nbsp;
        </span>
        {examination}
      </div>

      <div className="flex items-center">
        <ReportScoreBadge score={score} />
      </div>

      <div className="flex items-center text-sm text-white/60">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-white/35 sm:hidden">
          Date:&nbsp;
        </span>
        {date}
      </div>

      <div className="flex items-center">
        <Link
          href={href}
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand-400 transition-colors duration-150 hover:text-brand-300"
        >
          View Report
          <ChevronRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

export function ReportsTable({ reports }: { reports: RecentReportData[] }) {
  return <div>
    <div className={`hidden border-b border-white/10 px-5 py-3 text-[9px] font-bold uppercase tracking-wider text-white/35 sm:grid ${gridCols}`}><span>Case</span><span>Examination</span><span>Score</span><span>Date</span><span>Action</span></div>
    {reports.map((report) => <ReportRow key={`${report.caseTitle}-${report.date}`} {...report} />)}
  </div>;
}
