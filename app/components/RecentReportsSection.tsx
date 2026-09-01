import { recentReports } from "../lib/content";
import { viewAllReportsHref } from "../lib/navigation";
import { ClockIcon } from "./icons";
import { ReportsTable } from "./ReportsTable";

export function RecentReportsSection() {
  return (
    <section className="mt-14">
      <ReportsTable
        title="Recent Reports"
        icon={ClockIcon}
        reports={recentReports}
        viewAllHref={viewAllReportsHref}
      />
    </section>
  );
}
