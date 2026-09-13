import { ReferenceDashboard } from "../admin/page";
import { demoStudentProfile } from "@/lib/demo-data";

export default function StudentDashboardPage() {
  const firstName = demoStudentProfile.name.split(" ")[0];

  return <ReferenceDashboard firstName={firstName} startReportHref="/new-report" />;
}
