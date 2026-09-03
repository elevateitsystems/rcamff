import Link from "next/link";
import type { ComponentType } from "react";
import type { RecentReportData } from "@/app/lib/content";
import { ChevronRightIcon, type IconProps } from "@/app/components/icons";
import { ReportRow } from "./ReportRow";

const headerGridCols =
  "hidden sm:grid sm:grid-cols-[minmax(0,2.1fr)_minmax(0,1.15fr)_minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1fr)] sm:gap-4";

interface ReportsTableProps {
  title: string;
  icon: ComponentType<IconProps>;
  reports: RecentReportData[];
  viewAllHref?: string;
}

export function ReportsTable({
  title,
  icon: Icon,
  reports,
  viewAllHref,
}: ReportsTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface">
      <div className="flex items-center justify-between border-b border-border-subtle px-5 py-5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <Icon className="h-5 w-5 text-white/50" />
          <h2 className="text-base font-bold text-white sm:text-lg">{title}</h2>
        </div>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-400 transition-colors duration-150 hover:text-brand-300"
          >
            View All
            <ChevronRightIcon className="h-4 w-4" />
          </Link>
        )}
      </div>

      <div className={`${headerGridCols} px-6 pt-4`}>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-white/35">
          Case
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-white/35">
          Examination
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-white/35">
          Score
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-white/35">
          Date
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-white/35">
          Feedback
        </span>
      </div>

      <div className="mt-1 divide-y divide-border-subtle">
        {reports.map((report) => (
          <ReportRow key={report.caseTitle} {...report} />
        ))}
      </div>
    </div>
  );
}
