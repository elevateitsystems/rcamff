import { recentReports } from "@/app/lib/content";
import { ReportsTable } from "@/app/components/ReportsTable";
import { ClockIcon } from "@/app/components/icons";

export default function MyReportsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-16 lg:py-20">
      <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
        My Reports
      </h1>
      <p className="mt-2 text-white/50">
        Every report you&apos;ve submitted, along with its AI feedback score.
      </p>

      <div className="mt-6">
        <ReportsTable title="All Reports" icon={ClockIcon} reports={recentReports} />
      </div>
    </main>
  );
}
